import init, { Numbat, FormatType } from 'numbat-wasm'
import { registerSW } from 'virtual:pwa-register'

// Keep --vh in sync with the visible viewport so the layout shrinks correctly
// when the mobile keyboard opens. visualViewport is more reliable than dvh on
// iOS Safari and older Android browsers.
function syncViewportHeight(): void {
  const h = window.visualViewport ? window.visualViewport.height : window.innerHeight
  document.documentElement.style.setProperty('--vh', `${h}px`)
  window.scrollTo(0, 0)
}
syncViewportHeight()
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', syncViewportHeight)
} else {
  window.addEventListener('resize', syncViewportHeight)
}

const output           = document.getElementById('output')!
const form             = document.getElementById('form') as HTMLFormElement
const input            = document.getElementById('input') as HTMLInputElement
const variablesList      = document.getElementById('variables-list')!
const tabsScroll         = document.getElementById('tabs-scroll')!
const sessionSelect      = document.getElementById('session-select') as HTMLSelectElement
const sidebarMiddle      = document.getElementById('sidebar-middle')!
const scriptsFileInput = document.getElementById('scripts-file-input') as HTMLInputElement

// Names may use any letter (let Δt = 3 s); functions may have type parameters
const LET_PATTERN          = /^let\s+([\p{L}_][\p{L}\p{N}_]*)/u
const FN_PATTERN           = /^fn\s+([\p{L}_][\p{L}\p{N}_]*)\s*(?:<[^>]*>)?\s*(\([^)]*\))/u
const LET_PATTERN_ALL      = new RegExp(LET_PATTERN.source, 'gmu')
const FN_PATTERN_ALL       = new RegExp(FN_PATTERN.source, 'gmu')
const SESSIONS_KEY         = 'calcite-sessions'
const MAX_UNNAMED_SESSIONS = 10

interface ScriptEntry {
  name: string
  fnCount: number
  letCount: number
}

interface Session {
  id: number
  label: string
  named: boolean
  inputs: string[]
  scripts: ScriptEntry[]
}

interface UnitEntry {
  symbol: string
  name: string
}

interface UnitCategory {
  name: string
  units: UnitEntry[]
}

interface DimensionCategory {
  name: string
  dimensions: string[]
}

const variables = new Set<string>()
const functions = new Map<string, string>()  // name → params string
let numbat!: Numbat
let exchangeRates: ExchangeRates | null = null  // the newest known rates
let activeRates: ExchangeRates | null = null    // the rates that `numbat` uses
let pageUsed = false      // the user did something since the page opened
let hasUnsavedState = false  // Clear removed inputs whose definitions remain
let currentSession!: Session
let historyIndex = -1  // -1 = not navigating; 0 = most recent input
let historyDraft = ''  // saved input text before navigating

// ── HTML helpers ──────────────────────────────────────────────────────────────

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

// Numbat escapes strings in results but not in diagnostics, for example
// error("<img …>") or its own <input:1> locations. Keep only the tags its HTML
// formatter writes and show every other "<" as text.
function sanitizeNumbatHtml(html: string): string {
  return html.replace(/<(?!\/span>|span class="numbat-[a-z-]+">|br>)/g, '&lt;')
}

// An exception from Numbat means that its WASM instance stopped (for example
// from endless recursion) and cannot be used again.
function describeCrash(err: unknown): string {
  const message = err instanceof Error ? err.message : String(err)
  return escapeHtml(`Numbat stopped: ${message}. Reload the page to continue.`)
}

function stripJqueryTerminal(text: string): string {
  // jquery.terminal format: [[style]content] — strip markup, keep content
  let prev = ''
  while (prev !== text) {
    prev = text
    text = text.replace(/\[\[[^\]]*\]([\s\S]*?)\]/g, '$1')
  }
  return text
}

function formatCommandOutput(raw: string): string {
  // Numbat is initialised with FormatType.Html, so error output from commands
  // may already be HTML. Strip jquery.terminal markup but do not re-escape, as
  // doing so would double-encode any HTML tags in the output.
  return sanitizeNumbatHtml(stripJqueryTerminal(raw)).replace(/\n/g, '<br>')
}

function closeMobileSidebar(): void {
  document.getElementById('variables')!.classList.remove('mobile-open')
}

// ── Focus trap ────────────────────────────────────────────────────────────────

const FOCUSABLE_SELECTOR = 'button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'

function trapFocus(e: KeyboardEvent, container: HTMLElement): void {
  const focusable = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
  if (focusable.length === 0) return
  const first = focusable[0]
  const last  = focusable[focusable.length - 1]
  if (e.shiftKey) {
    if (document.activeElement === first) { e.preventDefault(); last.focus() }
  } else {
    if (document.activeElement === last)  { e.preventDefault(); first.focus() }
  }
}

function makeInteractive(el: HTMLElement, handler: () => void): void {
  el.setAttribute('role', 'button')
  el.tabIndex = 0
  el.addEventListener('click', handler)
  el.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler() }
  })
}

function insertIntoInput(text: string): void {
  const len   = input.value.length
  // The input keeps its cursor position while a key or a popup has the focus,
  // but replace selected text only when the user can see the selection
  const end   = input.selectionEnd ?? len
  const start = document.activeElement === input ? (input.selectionStart ?? len) : end
  input.setRangeText(text, start, end, 'end')
  historyIndex = -1
  input.focus()
}

// Uploaded scripts are saved as inputs too, but do not fit a one-line field
function historyInputs(): string[] {
  return currentSession.inputs.filter(i => !i.includes('\n'))
}

function resetHistory(): void {
  historyIndex = -1
  historyDraft = ''
}

function appendEntry(query: string, result: string, isError: boolean): void {
  const entry = document.createElement('div')
  entry.className = 'entry' + (isError ? ' error' : '')

  const queryEl = document.createElement('div')
  queryEl.className = 'query'
  queryEl.textContent = query
  queryEl.title = 'Re-use this expression'
  makeInteractive(queryEl, () => insertIntoInput(query))

  const resultEl = document.createElement('div')
  resultEl.className = 'result'
  resultEl.innerHTML = result

  entry.appendChild(queryEl)
  entry.appendChild(resultEl)
  output.appendChild(entry)
  output.scrollTop = output.scrollHeight
}

// ── Variables sidebar ─────────────────────────────────────────────────────────

function tryInterpret(code: string): boolean {
  try {
    return !numbat.interpret(code).is_error
  } catch {
    return false
  }
}

function updateVariables(): void {
  if (variables.size === 0) {
    variablesList.innerHTML = '<p class="no-vars">No variables yet</p>'
    return
  }
  variablesList.innerHTML = ''
  // Reading a variable sets Numbat's `ans`, so keep the user's and restore it
  const keptAns = tryInterpret('let _calcite_ans = ans')
  for (const name of variables) {
    try {
      const result = numbat.interpret(name)
      if (!result.is_error) {
        const item = document.createElement('div')
        item.className = 'var-item'
        item.title = `Insert "${name}"`
        makeInteractive(item, () => { insertIntoInput(name); closeMobileSidebar() })
        const nameEl = document.createElement('span')
        nameEl.className = 'var-name'
        nameEl.textContent = name
        const valueEl = document.createElement('span')
        valueEl.className = 'var-value'
        valueEl.innerHTML = sanitizeNumbatHtml(result.output)
        item.appendChild(nameEl)
        item.appendChild(valueEl)
        variablesList.appendChild(item)
      }
    } catch {
      // skip variables that fail to evaluate
    }
  }
  if (keptAns) tryInterpret('_calcite_ans')
}

// ── Functions sidebar ─────────────────────────────────────────────────────────

function updateFunctions(): void {
  const list = document.getElementById('functions-list')!
  if (functions.size === 0) {
    list.innerHTML = '<p class="no-vars">No functions yet</p>'
    return
  }
  list.innerHTML = ''
  for (const [name, params] of functions) {
    const item = document.createElement('div')
    item.className = 'fn-item'
    item.title = `Insert "${name}("`
    makeInteractive(item, () => { hidePopup('functions-popup'); insertIntoInput(name + '(') })

    const nameEl = document.createElement('span')
    nameEl.className = 'fn-name'
    nameEl.textContent = name

    const paramsEl = document.createElement('span')
    paramsEl.className = 'fn-params'
    paramsEl.textContent = params

    item.appendChild(nameEl)
    item.appendChild(paramsEl)
    list.appendChild(item)
  }
}

// ── Scripts sidebar ───────────────────────────────────────────────────────────

function addScriptItem(name: string, fnCount: number, letCount: number, isError: boolean): void {
  const list = document.getElementById('scripts-list')!
  const placeholder = list.querySelector('.no-vars')
  if (placeholder) list.removeChild(placeholder)

  const item = document.createElement('div')
  item.className = 'script-item' + (isError ? ' error' : '')

  const nameEl = document.createElement('span')
  nameEl.className = 'script-name'
  nameEl.textContent = name

  const metaEl = document.createElement('span')
  metaEl.className = 'script-meta'
  if (isError) {
    metaEl.textContent = 'failed to load'
  } else {
    const parts: string[] = []
    if (fnCount  > 0) parts.push(`${fnCount} function${fnCount  !== 1 ? 's' : ''}`)
    if (letCount > 0) parts.push(`${letCount} variable${letCount !== 1 ? 's' : ''}`)
    metaEl.textContent = parts.length > 0 ? parts.join(', ') : 'loaded'
  }

  item.appendChild(nameEl)
  item.appendChild(metaEl)
  list.appendChild(item)
}

// ── Session storage ───────────────────────────────────────────────────────────

// The sessions as JSON while the browser refuses to store them, else null
let unstoredSessions: string | null = null

function loadSessions(): Session[] {
  try {
    const stored: unknown = JSON.parse(unstoredSessions ?? localStorage.getItem(SESSIONS_KEY) ?? '[]')
    if (!Array.isArray(stored)) return []
    return (stored as Partial<Session>[])
      .filter(s => typeof s?.id === 'number')
      .map(s => ({
        id: s.id!,
        label: String(s.label ?? 'Session'),
        named: s.named === true,
        inputs: Array.isArray(s.inputs) ? s.inputs.filter(i => typeof i === 'string') : [],
        scripts: Array.isArray(s.scripts) ? s.scripts : [],
      }))
  } catch {
    return []
  }
}

function showStorageNotice(): void {
  const entry = document.createElement('div')
  entry.className = 'entry error storage-notice'
  const message = document.createElement('div')
  message.className = 'result'
  message.textContent = 'The browser cannot save sessions. They are lost when this page closes.'
  entry.appendChild(message)
  output.appendChild(entry)
}

function saveSessions(sessions: Session[]): void {
  const json = JSON.stringify(sessions)
  try {
    localStorage.setItem(SESSIONS_KEY, json)
    unstoredSessions = null
  } catch {
    // Storage full or unavailable: keep the sessions in memory, and say so once
    if (unstoredSessions === null) showStorageNotice()
    unstoredSessions = json
  }
}

function createSession(): Session {
  return {
    id: Date.now(),
    label: new Date().toLocaleString('en-GB', {
      day: 'numeric', month: 'short',
      hour: '2-digit', minute: '2-digit',
    }),
    named: false,
    inputs: [],
    scripts: [],
  }
}

function saveCurrentSession(): void {
  const all = loadSessions()
  const idx = all.findIndex(s => s.id === currentSession.id)
  if (idx >= 0) {
    all[idx] = currentSession
  } else {
    all.unshift(currentSession)
  }
  // Prune unnamed sessions beyond the limit; named sessions are never pruned
  let unnamedCount = 0
  const pruned = all.filter(s => {
    if (s.named) return true
    unnamedCount++
    return unnamedCount <= MAX_UNNAMED_SESSIONS
  })
  saveSessions(pruned)
}

// Before leaving the current session: save it, or drop it when it is empty
function storeOrDiscardCurrentSession(): void {
  if (!currentSession) return
  if (currentSession.inputs.length === 0 && !currentSession.named) {
    saveSessions(loadSessions().filter(s => s.id !== currentSession.id))
  } else {
    saveCurrentSession()
  }
}

// ── Tab bar ───────────────────────────────────────────────────────────────────

function renderTabBar(): void {
  const all     = loadSessions()
  const ordered = [...all].reverse()  // oldest first (left-to-right, browser style)

  // Desktop: tab pills
  tabsScroll.innerHTML = ''
  tabsScroll.setAttribute('role', 'tablist')
  tabsScroll.setAttribute('aria-label', 'Sessions')
  for (const session of ordered) {
    const isCurrent = session.id === currentSession.id

    const tab = document.createElement('div')
    tab.className = 'tab' + (isCurrent ? ' active' : '') + (session.named ? ' named' : '')
    tab.setAttribute('role', 'tab')
    tab.setAttribute('aria-selected', isCurrent ? 'true' : 'false')
    tab.setAttribute('aria-controls', 'output')

    const label = document.createElement('span')
    label.className = 'tab-label'
    label.textContent = session.label
    if (!isCurrent) {
      label.tabIndex = 0
      label.addEventListener('click', () => replaySession(session.id))
      label.addEventListener('keydown', (e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replaySession(session.id) }
      })
    }
    label.addEventListener('dblclick', (e: MouseEvent) => {
      e.stopPropagation()
      startRename(session, label)
    })
    tab.appendChild(label)

    const close = document.createElement('button')
    close.className = 'tab-close'
    close.textContent = '×'
    close.title = 'Close session'
    close.addEventListener('click', (e: MouseEvent) => {
      e.stopPropagation()
      const all = loadSessions()
      const remaining = all.filter(s => s.id !== session.id)
      saveSessions(remaining)
      if (isCurrent) {
        // Mark as discarded so replaySession / startNewSession won't re-save it
        currentSession.inputs = []
        currentSession.named = false
        if (remaining.length > 0) {
          replaySession(remaining[0].id)
        } else {
          startNewSession()
        }
      } else {
        renderTabBar()
      }
    })
    tab.appendChild(close)

    tabsScroll.appendChild(tab)
  }

  // Scroll active tab into view
  const activeTab = tabsScroll.querySelector('.tab.active')
  if (activeTab) activeTab.scrollIntoView({ block: 'nearest', inline: 'nearest' })

  // Mobile: select dropdown
  sessionSelect.innerHTML = ''
  const named   = ordered.filter(s => s.named)
  const unnamed = ordered.filter(s => !s.named)

  function addOption(session: Session, parent: HTMLElement | HTMLSelectElement): void {
    const opt = document.createElement('option')
    opt.value = String(session.id)
    opt.textContent = session.label
    opt.selected = session.id === currentSession.id
    parent.appendChild(opt)
  }

  if (named.length > 0 && unnamed.length > 0) {
    const savedGroup = document.createElement('optgroup')
    savedGroup.label = 'Saved'
    named.forEach(s => addOption(s, savedGroup))
    sessionSelect.appendChild(savedGroup)

    const recentGroup = document.createElement('optgroup')
    recentGroup.label = 'Recent'
    unnamed.forEach(s => addOption(s, recentGroup))
    sessionSelect.appendChild(recentGroup)
  } else {
    ordered.forEach(s => addOption(s, sessionSelect))
  }
}

function startRename(session: Session, labelEl: HTMLSpanElement): void {
  const editor = document.createElement('input')
  editor.type = 'text'
  editor.className = 'tab-rename-input'
  editor.value = session.label

  labelEl.replaceWith(editor)
  editor.focus()
  editor.select()

  function commit(): void {
    const newName = editor.value.trim()
    if (newName && newName !== session.label) {
      // `session` is a copy from when the tab was drawn: its inputs may be old
      if (session.id === currentSession.id) {
        currentSession.label = newName
        currentSession.named = true
        saveCurrentSession()
      } else {
        saveSessions(loadSessions().map(s =>
          s.id === session.id ? { ...s, label: newName, named: true } : s
        ))
      }
    }
    renderTabBar()
  }

  editor.addEventListener('blur', commit)
  editor.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Enter')  { e.preventDefault(); editor.blur() }
    if (e.key === 'Escape') { editor.value = session.label; editor.blur() }
  })
}

function startNewSession(): void {
  storeOrDiscardCurrentSession()

  initNumbat()
  variables.clear()
  functions.clear()
  output.innerHTML = ''
  document.getElementById('scripts-list')!.innerHTML = '<p class="no-vars">No scripts loaded</p>'
  updateVariables()
  updateFunctions()

  currentSession = createSession()
  saveCurrentSession()
  renderTabBar()

  resetHistory()
  input.value = ''
  input.focus()
}

// ── Replay ────────────────────────────────────────────────────────────────────

async function replaySession(sessionId: number): Promise<void> {
  // Re-fetch from storage to avoid using a stale snapshot
  const all = loadSessions()
  const session = all.find(s => s.id === sessionId)
  if (!session) return

  storeOrDiscardCurrentSession()
  replayInputs(session)
}

function replayInputs(session: Session): void {
  initNumbat()
  variables.clear()
  functions.clear()
  output.innerHTML = ''
  document.getElementById('scripts-list')!.innerHTML = '<p class="no-vars">No scripts loaded</p>'

  currentSession = session
  resetHistory()
  renderTabBar()

  for (const query of session.inputs) {
    let result  = ''
    let isError = false
    try {
      const cmdResult = numbat.try_run_command(query)
      if (cmdResult.is_command) {
        if (cmdResult.should_reset) {
          output.innerHTML = ''
          variables.clear()
          functions.clear()
        } else if (cmdResult.should_clear) {
          output.innerHTML = ''
        } else {
          result = formatCommandOutput(cmdResult.output ?? '(command executed)')
        }
      } else {
        const interpreterOutput = numbat.interpret(query)
        result  = sanitizeNumbatHtml(interpreterOutput.output)
        isError = interpreterOutput.is_error
        if (!isError) {
          for (const m of query.matchAll(LET_PATTERN_ALL)) variables.add(m[1])
          for (const m of query.matchAll(FN_PATTERN_ALL)) functions.set(m[1], m[2])
        }
      }
    } catch (err) {
      result  = describeCrash(err)
      isError = true
    }
    if (result) appendEntry(query, result, isError)
  }

  updateVariables()
  updateFunctions()
  for (const script of session.scripts ?? []) {
    addScriptItem(script.name, script.fnCount, script.letCount, false)
  }
  input.focus()
}

// ── Units section ─────────────────────────────────────────────────────────────

const UNIT_CATEGORIES: UnitCategory[] = [
  { name: 'Length', units: [
    { symbol: 'm',    name: 'metre' },
    { symbol: 'km',   name: 'kilometre' },
    { symbol: 'cm',   name: 'centimetre' },
    { symbol: 'mm',   name: 'millimetre' },
    { symbol: 'μm',   name: 'micrometre' },
    { symbol: 'nm',   name: 'nanometre' },
    { symbol: 'ft',   name: 'foot' },
    { symbol: 'in',   name: 'inch' },
    { symbol: 'yd',   name: 'yard' },
    { symbol: 'mi',   name: 'mile' },
    { symbol: 'nmi',  name: 'nautical mile' },
    { symbol: 'ly',   name: 'light year' },
    { symbol: 'AU',   name: 'astronomical unit' },
    { symbol: 'pc',   name: 'parsec' },
  ]},
  { name: 'Mass', units: [
    { symbol: 'kg',   name: 'kilogram' },
    { symbol: 'g',    name: 'gram' },
    { symbol: 'mg',   name: 'milligram' },
    { symbol: 'μg',   name: 'microgram' },
    { symbol: 'tonne', name: 'metric tonne' },
    { symbol: 'lb',   name: 'pound' },
    { symbol: 'oz',   name: 'ounce' },
    { symbol: 'stone', name: 'stone' },
  ]},
  { name: 'Time', units: [
    { symbol: 's',     name: 'second' },
    { symbol: 'ms',    name: 'millisecond' },
    { symbol: 'μs',    name: 'microsecond' },
    { symbol: 'ns',    name: 'nanosecond' },
    { symbol: 'min',   name: 'minute' },
    { symbol: 'h',     name: 'hour' },
    { symbol: 'day',   name: 'day' },
    { symbol: 'week',  name: 'week' },
    { symbol: 'month', name: 'month' },
    { symbol: 'year',  name: 'year' },
  ]},
  { name: 'Temperature', units: [
    { symbol: 'K',          name: 'kelvin' },
    { symbol: 'celsius',    name: 'degrees Celsius (°C)' },
    { symbol: 'fahrenheit', name: 'degrees Fahrenheit (°F)' },
  ]},
  { name: 'Area', units: [
    { symbol: 'm²',   name: 'square metre' },
    { symbol: 'km²',  name: 'square kilometre' },
    { symbol: 'cm²',  name: 'square centimetre' },
    { symbol: 'ft²',  name: 'square foot' },
    { symbol: 'in²',  name: 'square inch' },
    { symbol: 'ha',   name: 'hectare' },
    { symbol: 'acre', name: 'acre' },
  ]},
  { name: 'Volume', units: [
    { symbol: 'm³',   name: 'cubic metre' },
    { symbol: 'L',    name: 'litre' },
    { symbol: 'mL',   name: 'millilitre' },
    { symbol: 'μL',   name: 'microlitre' },
  ]},
  { name: 'Volume (UK)', units: [
    { symbol: 'UK_gal',  name: 'imperial gallon' },
    { symbol: 'UK_qt',   name: 'imperial quart' },
    { symbol: 'UK_pt',   name: 'imperial pint' },
    { symbol: 'UK_floz', name: 'imperial fluid ounce' },
  ]},
  { name: 'Volume (US)', units: [
    { symbol: 'gal',  name: 'US gallon' },
    { symbol: 'pint', name: 'US pint' },
    { symbol: 'cup',  name: 'US cup' },
    { symbol: 'floz', name: 'US fluid ounce' },
  ]},
  { name: 'Speed', units: [
    { symbol: 'km/h', name: 'kilometre per hour' },
    { symbol: 'mph',  name: 'mile per hour' },
    { symbol: 'knot', name: 'knot' },
    { symbol: 'c',    name: 'speed of light' },
  ]},
  { name: 'Force', units: [
    { symbol: 'N',    name: 'newton' },
    { symbol: 'kN',   name: 'kilonewton' },
    { symbol: 'MN',   name: 'meganewton' },
    { symbol: 'lbf',  name: 'pound-force' },
  ]},
  { name: 'Energy', units: [
    { symbol: 'J',    name: 'joule' },
    { symbol: 'kJ',   name: 'kilojoule' },
    { symbol: 'MJ',   name: 'megajoule' },
    { symbol: 'cal',  name: 'calorie' },
    { symbol: 'kcal', name: 'kilocalorie' },
    { symbol: 'Wh',   name: 'watt-hour' },
    { symbol: 'kWh',  name: 'kilowatt-hour' },
    { symbol: 'eV',   name: 'electronvolt' },
    { symbol: 'BTU',  name: 'British thermal unit' },
  ]},
  { name: 'Power', units: [
    { symbol: 'mW',   name: 'milliwatt' },
    { symbol: 'W',    name: 'watt' },
    { symbol: 'kW',   name: 'kilowatt' },
    { symbol: 'MW',   name: 'megawatt' },
    { symbol: 'GW',   name: 'gigawatt' },
    { symbol: 'hp',   name: 'metric horsepower' },
  ]},
  { name: 'Pressure', units: [
    { symbol: 'Pa',   name: 'pascal' },
    { symbol: 'kPa',  name: 'kilopascal' },
    { symbol: 'MPa',  name: 'megapascal' },
    { symbol: 'bar',  name: 'bar' },
    { symbol: 'mbar', name: 'millibar' },
    { symbol: 'atm',  name: 'atmosphere' },
    { symbol: 'psi',  name: 'pounds per square inch' },
    { symbol: 'mmHg', name: 'millimetre of mercury' },
  ]},
  { name: 'Electrical', units: [
    { symbol: 'V',   name: 'volt' },
    { symbol: 'mV',  name: 'millivolt' },
    { symbol: 'kV',  name: 'kilovolt' },
    { symbol: 'A',   name: 'ampere' },
    { symbol: 'mA',  name: 'milliampere' },
    { symbol: 'Ω',   name: 'ohm' },
    { symbol: 'kΩ',  name: 'kiloohm' },
    { symbol: 'MΩ',  name: 'megaohm' },
    { symbol: 'F',   name: 'farad' },
    { symbol: 'μF',  name: 'microfarad' },
    { symbol: 'nF',  name: 'nanofarad' },
    { symbol: 'H',   name: 'henry' },
    { symbol: 'T',   name: 'tesla' },
    { symbol: 'C',   name: 'coulomb' },
  ]},
  { name: 'Digital', units: [
    { symbol: 'bit', name: 'bit' },
    { symbol: 'B',   name: 'byte' },
    { symbol: 'kB',  name: 'kilobyte' },
    { symbol: 'MB',  name: 'megabyte' },
    { symbol: 'GB',  name: 'gigabyte' },
    { symbol: 'TB',  name: 'terabyte' },
    { symbol: 'KiB', name: 'kibibyte' },
    { symbol: 'MiB', name: 'mebibyte' },
    { symbol: 'GiB', name: 'gibibyte' },
    { symbol: 'TiB', name: 'tebibyte' },
  ]},
  { name: 'Frequency', units: [
    { symbol: 'Hz',  name: 'hertz' },
    { symbol: 'kHz', name: 'kilohertz' },
    { symbol: 'MHz', name: 'megahertz' },
    { symbol: 'GHz', name: 'gigahertz' },
    { symbol: 'THz', name: 'terahertz' },
    { symbol: 'rpm', name: 'revolutions per minute' },
  ]},
  { name: 'Angle', units: [
    { symbol: 'rad',    name: 'radian' },
    { symbol: 'degree', name: 'degree (°)' },
    { symbol: 'arcmin', name: 'arcminute' },
    { symbol: 'arcsec', name: 'arcsecond' },
  ]},
  { name: 'Luminosity', units: [
    { symbol: 'cd', name: 'candela' },
    { symbol: 'lm', name: 'lumen' },
    { symbol: 'lx', name: 'lux' },
  ]},
]

function buildUnitsSection(): void {
  const body = document.getElementById('units-section-body')!
  for (const category of UNIT_CATEGORIES) {
    const section = document.createElement('div')
    section.className = 'unit-category'

    const heading = document.createElement('h4')
    heading.textContent = category.name
    section.appendChild(heading)

    const chips = document.createElement('div')
    chips.className = 'unit-chips'
    for (const unit of category.units) {
      const chip = document.createElement('button')
      chip.type = 'button'
      chip.className = 'unit-chip'
      chip.textContent = unit.symbol
      chip.title = unit.name
      chip.addEventListener('click', () => { hidePopup('units-popup'); insertIntoInput(unit.symbol) })
      chips.appendChild(chip)
    }
    section.appendChild(chips)
    body.appendChild(section)
  }
}

// ── Dimensions section ────────────────────────────────────────────────────────

const DIMENSION_CATEGORIES: DimensionCategory[] = [
  { name: 'Base', dimensions: [
    'Length',
    'Mass',
    'Time',
    'Current',
    'Temperature',
    'AmountOfSubstance',
    'LuminousIntensity',
  ]},
  { name: 'Geometry', dimensions: [
    'Area',
    'Volume',
    'Angle',
    'SolidAngle',
    'Wavenumber',
  ]},
  { name: 'Mechanics', dimensions: [
    'Velocity',
    'Acceleration',
    'Jerk',
    'Frequency',
    'Force',
    'Pressure',
    'Energy',
    'Power',
    'Momentum',
    'Torque',
    'Action',
    'DynamicViscosity',
    'KinematicViscosity',
  ]},
  { name: 'Electricity & Magnetism', dimensions: [
    'ElectricCharge',
    'Voltage',
    'ElectricResistance',
    'ElectricConductance',
    'Capacitance',
    'Inductance',
    'MagneticFlux',
    'MagneticFluxDensity',
  ]},
  { name: 'Thermodynamics', dimensions: [
    'Entropy',
    'HeatCapacity',
    'SpecificHeatCapacity',
    'ThermalConductivity',
    'Irradiance',
  ]},
  { name: 'Light', dimensions: [
    'LuminousFlux',
    'Illuminance',
    'Luminance',
  ]},
  { name: 'Chemistry', dimensions: [
    'MolarMass',
    'ChemicalPotential',
    'MolarHeatCapacity',
    'Molarity',
    'MolarVolume',
    'CatalyticActivity',
  ]},
  { name: 'Radiation', dimensions: [
    'AbsorbedDose',
    'EquivalentDose',
    'Activity',
  ]},
  { name: 'Other', dimensions: [
    'MassDensity',
    'DigitalInformation',
    'Money',
  ]},
]

function buildDimensionsSection(): void {
  const body = document.getElementById('dimensions-section-body')!
  for (const category of DIMENSION_CATEGORIES) {
    const section = document.createElement('div')
    section.className = 'unit-category'

    const heading = document.createElement('h4')
    heading.textContent = category.name
    section.appendChild(heading)

    const chips = document.createElement('div')
    chips.className = 'unit-chips'
    for (const dim of category.dimensions) {
      const chip = document.createElement('button')
      chip.type = 'button'
      chip.className = 'unit-chip'
      chip.textContent = dim
      chip.addEventListener('click', () => { hidePopup('dimensions-popup'); insertIntoInput(dim) })
      chips.appendChild(chip)
    }
    section.appendChild(chips)
    body.appendChild(section)
  }
}

// ── Built-in reference data ───────────────────────────────────────────────────

interface BuiltinFnEntry {
  name: string
  params: string
  note?: string
}

interface BuiltinFnCategory {
  name: string
  fns: BuiltinFnEntry[]
}

const BUILTIN_FN_CATEGORIES: BuiltinFnCategory[] = [
  { name: 'Trigonometry', fns: [
    { name: 'sin',   params: '(x)' },
    { name: 'cos',   params: '(x)' },
    { name: 'tan',   params: '(x)' },
    { name: 'asin',  params: '(x)' },
    { name: 'acos',  params: '(x)' },
    { name: 'atan',  params: '(x)' },
    { name: 'atan2', params: '(y, x)' },
    { name: 'sinh',  params: '(x)' },
    { name: 'cosh',  params: '(x)' },
    { name: 'tanh',  params: '(x)' },
    { name: 'asinh', params: '(x)' },
    { name: 'acosh', params: '(x)' },
    { name: 'atanh', params: '(x)' },
  ]},
  { name: 'Numeric', fns: [
    { name: 'abs',   params: '(x)' },
    { name: 'round', params: '(x)' },
    { name: 'floor', params: '(x)' },
    { name: 'ceil',  params: '(x)' },
    { name: 'sqrt',  params: '(x)' },
    { name: 'cbrt',  params: '(x)' },
    { name: 'sqr',   params: '(x)' },
    { name: 'mod',   params: '(x, y)' },
    { name: 'gcd',   params: '(x, y)' },
    { name: 'lcm',   params: '(x, y)' },
    { name: 'trunc', params: '(x)' },
    { name: 'factorial', params: '(n)' },
  ]},
  { name: 'Exponential', fns: [
    { name: 'exp',   params: '(x)' },
    { name: 'ln',    params: '(x)' },
    { name: 'log',   params: '(x)', note: 'natural logarithm, the same as ln' },
    { name: 'log2',  params: '(x)' },
    { name: 'log10', params: '(x)' },
  ]},
  { name: 'Lists', fns: [
    { name: 'sum',     params: '([a, b, …])' },
    { name: 'mean',    params: '([a, b, …])' },
    { name: 'maximum', params: '([a, b, …])' },
    { name: 'minimum', params: '([a, b, …])' },
  ]},
  { name: 'Dates', fns: [
    { name: 'now',          params: '()' },
    { name: 'today',        params: '()' },
    { name: 'date',         params: '("2026-12-31")' },
    { name: 'datetime',     params: '("2026-12-31 18:00")' },
    { name: 'weekday',      params: '(date)' },
    { name: 'calendar_add', params: '(date, time)' },
    { name: 'calendar_sub', params: '(date, time)' },
  ]},
]

const BUILTIN_CONSTANT_NAMES = ['pi', 'tau', 'e', 'c', 'g0', 'G', 'k_B', 'N_A']

function buildBuiltinFunctionsSection(): void {
  const list = document.getElementById('builtin-functions')!

  const sep = document.createElement('hr')
  sep.className = 'builtin-separator'
  list.appendChild(sep)

  const container = document.createElement('div')
  container.id = 'builtin-functions-section'

  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = 'section-header-btn'
  btn.id = 'builtin-functions-toggle'

  const label = document.createElement('span')
  label.textContent = 'Built-in functions'
  const icon = document.createElement('span')
  icon.className = 'section-toggle-icon'
  icon.setAttribute('aria-hidden', 'true')
  icon.textContent = '›'
  btn.appendChild(label)
  btn.appendChild(icon)
  btn.setAttribute('aria-expanded', 'false')
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', String(container.classList.toggle('open')))
  })

  const body = document.createElement('div')
  body.id = 'builtin-functions-body'
  body.className = 'section-body'

  for (const category of BUILTIN_FN_CATEGORIES) {
    const catEl = document.createElement('div')
    catEl.className = 'unit-category'
    const heading = document.createElement('h4')
    heading.textContent = category.name
    catEl.appendChild(heading)
    const chips = document.createElement('div')
    chips.className = 'unit-chips'
    for (const fn of category.fns) {
      const chip = document.createElement('button')
      chip.type = 'button'
      chip.className = 'unit-chip'
      chip.textContent = fn.name
      chip.title = fn.name + fn.params + (fn.note ? ` — ${fn.note}` : '')
      chip.addEventListener('click', () => { hidePopup('functions-popup'); insertIntoInput(fn.name + (fn.params === '()' ? '()' : '(')) })
      chips.appendChild(chip)
    }
    catEl.appendChild(chips)
    body.appendChild(catEl)
  }

  container.appendChild(btn)
  container.appendChild(body)
  list.appendChild(container)
}

function buildBuiltinConstantsSection(): void {
  const sectionBody = document.querySelector<HTMLElement>('#variables-section .section-body')!

  const sep = document.createElement('hr')
  sep.className = 'builtin-separator'
  sectionBody.appendChild(sep)

  const container = document.createElement('div')
  container.id = 'builtin-constants-section'

  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = 'section-header-btn'
  btn.id = 'builtin-constants-toggle'

  const label = document.createElement('span')
  label.textContent = 'Built-in constants'
  const icon = document.createElement('span')
  icon.className = 'section-toggle-icon'
  icon.setAttribute('aria-hidden', 'true')
  icon.textContent = '›'
  btn.appendChild(label)
  btn.appendChild(icon)
  btn.setAttribute('aria-expanded', 'false')
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', String(container.classList.toggle('open')))
  })

  const body = document.createElement('div')
  body.id = 'builtin-constants-body'
  body.className = 'section-body'

  // A separate instance, so that reading the constants does not set `ans`
  const reader = Numbat.new(true, true, FormatType.Html)
  for (const name of BUILTIN_CONSTANT_NAMES) {
    try {
      const result = reader.interpret(name)
      if (result.is_error) continue
      const item = document.createElement('div')
      item.className = 'var-item'
      item.title = `Insert "${name}"`
      makeInteractive(item, () => { insertIntoInput(name); closeMobileSidebar() })
      const nameEl = document.createElement('span')
      nameEl.className = 'var-name'
      nameEl.textContent = name
      const valueEl = document.createElement('span')
      valueEl.className = 'var-value'
      valueEl.innerHTML = sanitizeNumbatHtml(result.output)
      item.appendChild(nameEl)
      item.appendChild(valueEl)
      body.appendChild(item)
    } catch {
      // skip
    }
  }
  reader.free()

  container.appendChild(btn)
  container.appendChild(body)
  sectionBody.appendChild(container)
}

// ── Script download ───────────────────────────────────────────────────────────

function downloadNbt(): void {
  // Only export user-typed let/fn definitions — not uploaded script file contents
  const definitions = currentSession.inputs.filter(
    input => !input.includes('\n') && (LET_PATTERN.test(input) || FN_PATTERN.test(input))
  )
  const content = definitions.join('\n')
  const blob = new Blob([content], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  const slug = currentSession.label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  a.download = `${slug || 'session'}.nbt`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

// ── Exchange rates ────────────────────────────────────────────────────────────

// The app includes the ECB rates of its build. It also asks the ECB for newer
// ones and stores them. The ECB does not let a web page read its daily XML file
// (no CORS header), but its data API has the same rates and does.
const LATEST_RATES_URL =
  'https://data-api.ecb.europa.eu/service/data/EXR/D..EUR.SP00.A?lastNObservations=1&detail=dataonly&format=csvdata'
const LATEST_RATES_KEY = 'calcite-latest-rates'

interface ExchangeRates {
  date: string                   // YYYY-MM-DD
  rates: Record<string, string>  // currency code → units for 1 EUR
}

const RATE_DATE = /^\d{4}-\d{2}-\d{2}$/

function isRate(code: string, rate: unknown): rate is string {
  return /^[A-Z]{3}$/.test(code) && typeof rate === 'string' &&
    /^\d+(\.\d+)?$/.test(rate) && Number(rate) > 0
}

function parseRatesXml(xml: string): ExchangeRates | null {
  const date  = xml.match(/time='(\d{4}-\d{2}-\d{2})'/)?.[1] ?? ''
  const rates = [...xml.matchAll(/currency='([A-Z]{3})'\s+rate='([0-9.]+)'/g)]
    .filter(([, code, rate]) => isRate(code, rate))
    .map(([, code, rate]) => [code, rate])
  return rates.length > 0 ? { date, rates: Object.fromEntries(rates) } : null
}

function parseRatesCsv(csv: string): ExchangeRates | null {
  const [header, ...lines] = csv.trim().split(/\r?\n/).map(line => line.split(','))
  const column = (name: string): number => header.indexOf(name)
  const rows = lines
    .map(row => ({
      code: row[column('CURRENCY')] ?? '',
      date: row[column('TIME_PERIOD')] ?? '',
      rate: row[column('OBS_VALUE')] ?? '',
    }))
    .filter(({ code, date, rate }) => RATE_DATE.test(date) && isRate(code, rate))
  // The API also returns the last rate of each currency that the ECB stopped
  const date = rows.reduce((latest, row) => row.date > latest ? row.date : latest, '')
  const current = rows.filter(row => row.date === date)
  return current.length > 0
    ? { date, rates: Object.fromEntries(current.map(({ code, rate }) => [code, rate])) }
    : null
}

function loadLatestRates(): ExchangeRates | null {
  try {
    const stored = JSON.parse(localStorage.getItem(LATEST_RATES_KEY) ?? 'null') as ExchangeRates | null
    if (!stored || !RATE_DATE.test(stored.date)) return null
    const rates = Object.entries(stored.rates).filter(([code, rate]) => isRate(code, rate))
    return rates.length > 0 ? { date: stored.date, rates: Object.fromEntries(rates) } : null
  } catch {
    return null
  }
}

// Uses interpret-based definitions exclusively — set_exchange_rates can only be
// called once per WASM module lifetime and crashes on any subsequent call.
function applyExchangeRates(): void {
  for (const [code, rate] of Object.entries(activeRates?.rates ?? {})) {
    numbat.interpret(`unit ${code} : Money = (1 / ${rate}) EUR`)
  }
}

function initNumbat(): void {
  numbat = Numbat.new(true, true, FormatType.Html)
  activeRates = exchangeRates
  hasUnsavedState = false
  applyExchangeRates()
  document.getElementById('rates-notice')!.hidden = true
  if (activeRates) showExchangeRates()
}

// Numbat cannot redefine a unit, so new rates need a new instance and the
// session's inputs again. That can change what the user sees (now() gives a new
// time, for example), so after the first action on the page the user decides.
function offerNewRates(): void {
  if (exchangeRates === activeRates) return
  const hasInputs = (currentSession?.inputs.length ?? 0) > 0
  // The definitions would be lost: the next instance gets the rates
  if (hasUnsavedState) return
  if (!hasInputs) initNumbat()
  else if (!pageUsed) recalculate()
  else {
    document.getElementById('rates-notice-text')!.textContent =
      `Newer exchange rates are available (${formatRatesDate(exchangeRates!)}).`
    document.getElementById('rates-notice')!.hidden = false
  }
}

function recalculate(): void {
  // Screen readers must not read the full history again
  output.setAttribute('aria-live', 'off')
  replayInputs(currentSession)
  setTimeout(() => output.setAttribute('aria-live', 'polite'), 1000)
}

const CURRENCY_SYMBOLS: Record<string, string> = {
  AUD: 'A$',  BGN: 'лв',  BRL: 'R$',  CAD: 'C$',  CHF: 'Fr',
  CNY: '¥',   CZK: 'Kč',  DKK: 'kr',  EUR: '€',   GBP: '£',
  HKD: 'HK$', HUF: 'Ft',  IDR: 'Rp',  ILS: '₪',   INR: '₹',
  ISK: 'kr',  JPY: '¥',   KRW: '₩',   MXN: '$',   MYR: 'RM',
  NOK: 'kr',  NZD: 'NZ$', PHP: '₱',   PLN: 'zł',  RON: 'lei',
  SEK: 'kr',  SGD: 'S$',  THB: '฿',   TRY: '₺',   USD: '$',
  ZAR: 'R',
}

function buildCurrencyChips(rates: ExchangeRates): void {
  const list = document.getElementById('currencies-list')!
  list.innerHTML = ''
  const codes = ['EUR', ...Object.keys(rates.rates)]
  codes.sort()
  const chips = document.createElement('div')
  chips.className = 'unit-chips'
  for (const code of codes) {
    const chip = document.createElement('button')
    chip.type = 'button'
    chip.className = 'unit-chip currency-chip'
    chip.addEventListener('click', () => { hidePopup('currencies-popup'); insertIntoInput(code) })

    const symbolEl = document.createElement('span')
    symbolEl.className = 'chip-symbol'
    symbolEl.textContent = CURRENCY_SYMBOLS[code] ?? code

    const codeEl = document.createElement('span')
    codeEl.className = 'chip-code'
    codeEl.textContent = code

    chip.appendChild(symbolEl)
    chip.appendChild(codeEl)
    chips.appendChild(chip)
  }
  list.appendChild(chips)
}

function formatRatesDate(rates: ExchangeRates): string {
  return rates.date
    ? new Date(rates.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : 'unknown date'
}

function showExchangeRates(): void {
  const statusEl = document.getElementById('currencies-status')!
  if (!activeRates) {
    statusEl.textContent = 'Unavailable'
    statusEl.className = 'currencies-error'
    return
  }
  statusEl.textContent = `European Central Bank rates · ${formatRatesDate(activeRates)}`
  statusEl.className = ''
  buildCurrencyChips(activeRates)
}

async function fetchIncludedRates(): Promise<void> {
  try {
    const response = await fetch('/ecb-rates.xml')
    if (!response.ok) throw new Error(`HTTP ${response.status}`)

    // The service worker does not control the first visit: fill its cache here,
    // so that currencies also work when the next visit is offline
    if ('caches' in window && !navigator.serviceWorker?.controller) {
      const copy = response.clone()
      void caches.open('exchange-rates').then(c => c.put('/ecb-rates.xml', copy)).catch(() => {})
    }

    const included = parseRatesXml(await response.text())
    if (included && (!exchangeRates || included.date > exchangeRates.date)) {
      exchangeRates = included
      offerNewRates()
    }
  } catch {
    // Use the stored rates, if there are any
  }
  if (exchangeRates === activeRates) showExchangeRates()
}

// The API can take many seconds, so nothing waits for it
async function fetchLatestRates(): Promise<void> {
  try {
    const response = await fetch(LATEST_RATES_URL, {
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: AbortSignal.timeout(60_000),
    })
    if (!response.ok) return
    const latest = parseRatesCsv(await response.text())
    if (!latest) return
    if (exchangeRates) {
      if (latest.date <= exchangeRates.date) return
      // The ECB can stop a currency, but a much shorter list is not complete
      const known = Object.keys(exchangeRates.rates).length
      if (Object.keys(latest.rates).length < known * 0.8) return
    }
    try {
      localStorage.setItem(LATEST_RATES_KEY, JSON.stringify(latest))
    } catch {
      // Storage is full or blocked: use them for this visit only
    }
    exchangeRates = latest
    offerNewRates()
  } catch {
    // Offline, blocked or too slow: keep the current rates
  }
}

// ── Session actions ───────────────────────────────────────────────────────────

function doReset(): void {
  initNumbat()
  output.innerHTML = ''
  variables.clear()
  functions.clear()
  updateVariables()
  updateFunctions()
  document.getElementById('scripts-list')!.innerHTML = '<p class="no-vars">No scripts loaded</p>'
  storeOrDiscardCurrentSession()
  currentSession = createSession()
  saveCurrentSession()
  renderTabBar()
  input.value = ''
  resetHistory()
}

function doClear(): void {
  output.innerHTML = ''
  if (currentSession.inputs.length > 0) hasUnsavedState = true
  document.getElementById('rates-notice')!.hidden = true
  currentSession.inputs = []
  saveCurrentSession()
  input.value = ''
  resetHistory()
}

// ── Popups ────────────────────────────────────────────────────────────────────

let popupTrigger: HTMLElement | null = null
const openPopups: string[] = []

function showPopup(id: string): void {
  if (openPopups.length === 0) popupTrigger = document.activeElement as HTMLElement
  openPopups.push(id)
  const popup = document.getElementById(id)!
  popup.classList.add('visible')
  document.getElementById(id + '-backdrop')!.classList.add('visible')
  const first = popup.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)
  first?.focus()
}

function hidePopup(id: string): void {
  document.getElementById(id)!.classList.remove('visible')
  document.getElementById(id + '-backdrop')!.classList.remove('visible')
  const idx = openPopups.lastIndexOf(id)
  if (idx >= 0) openPopups.splice(idx, 1)
  if (openPopups.length === 0) {
    popupTrigger?.focus()
    popupTrigger = null
  }
}

let confirmCallback: (() => void) | null = null

function showConfirmPopup(title: string, message: string, onConfirm: () => void, okLabel = 'Confirm'): void {
  document.getElementById('confirm-popup-title')!.textContent = title
  document.getElementById('confirm-popup-message')!.textContent = message
  document.getElementById('confirm-popup-ok')!.textContent = okLabel
  confirmCallback = onConfirm
  showPopup('confirm-popup')
}

function hideConfirmPopup(): void {
  hidePopup('confirm-popup')
  confirmCallback = null
}

function showInfoPopup(title: string, message: string, docUrl?: string): void {
  document.getElementById('info-popup-title')!.textContent = title
  document.getElementById('info-popup-message')!.textContent = message
  const link = document.getElementById('info-popup-link') as HTMLAnchorElement
  if (docUrl) {
    link.href = docUrl
    link.hidden = false
  } else {
    link.hidden = true
  }
  showPopup('info-popup')
}

function hideInfoPopup(): void { hidePopup('info-popup') }

// ── Main ──────────────────────────────────────────────────────────────────────

async function main(): Promise<void> {
  for (const type of ['pointerdown', 'click', 'keydown', 'input', 'wheel', 'touchstart']) {
    window.addEventListener(type, () => { pageUsed = true }, { capture: true, passive: true, once: true })
  }

  // Key sets only touch the page and storage, so they work while Numbat loads
  setupKeysets()

  // Until the app is ready, Enter must not submit the form and reload the page
  form.addEventListener('submit', e => e.preventDefault())

  const initMsg = document.createElement('div')
  initMsg.className = 'entry init-msg'
  initMsg.textContent = 'Loading…'
  output.appendChild(initMsg)

  try {
    await init()
  } catch (err) {
    initMsg.textContent = 'Failed to load: ' + (err instanceof Error ? err.message : String(err))
    initMsg.classList.add('error')
    return
  }

  exchangeRates = loadLatestRates()
  initNumbat()
  output.removeChild(initMsg)
  buildBuiltinFunctionsSection()
  buildBuiltinConstantsSection()

  // Fetch rates before replaying sessions so currency expressions don't error on reload
  // (but do not let a stalled connection stop the app from starting)
  await Promise.race([fetchIncludedRates(), new Promise(resolve => setTimeout(resolve, 5000))])

  // Load the most recent session, or start fresh
  const existing = loadSessions()
  if (existing.length > 0) {
    await replaySession(existing[0].id)
  } else {
    currentSession = createSession()
    saveCurrentSession()
    renderTabBar()
  }

  void fetchLatestRates()
  document.getElementById('rates-notice-btn')!.addEventListener('click', recalculate)

  // Units and Functions panel buttons → popups
  buildUnitsSection()
  document.getElementById('units-panel-btn')!.addEventListener('click', () => showPopup('units-popup'))
  document.getElementById('units-popup-close')!.addEventListener('click', () => hidePopup('units-popup'))
  document.getElementById('units-popup-backdrop')!.addEventListener('click', () => hidePopup('units-popup'))
  buildDimensionsSection()
  document.getElementById('dimensions-panel-btn')!.addEventListener('click', () => showPopup('dimensions-popup'))
  document.getElementById('dimensions-popup-close')!.addEventListener('click', () => hidePopup('dimensions-popup'))
  document.getElementById('dimensions-popup-backdrop')!.addEventListener('click', () => hidePopup('dimensions-popup'))
  document.getElementById('functions-panel-btn')!.addEventListener('click', () => showPopup('functions-popup'))
  document.getElementById('functions-popup-close')!.addEventListener('click', () => hidePopup('functions-popup'))
  document.getElementById('functions-popup-backdrop')!.addEventListener('click', () => hidePopup('functions-popup'))
  document.getElementById('scripts-panel-btn')!.addEventListener('click', () => showPopup('scripts-popup'))
  document.getElementById('scripts-popup-close')!.addEventListener('click', () => hidePopup('scripts-popup'))
  document.getElementById('scripts-popup-backdrop')!.addEventListener('click', () => hidePopup('scripts-popup'))
  document.getElementById('scripts-upload-btn')!.addEventListener('click', () => scriptsFileInput.click())
  document.getElementById('scripts-download-btn')!.addEventListener('click', downloadNbt)
  scriptsFileInput.addEventListener('change', async () => {
    const file = scriptsFileInput.files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      const out = numbat.interpret(text)
      if (!out.is_error) {
        const fnMatches  = [...text.matchAll(FN_PATTERN_ALL)]
        const letMatches = [...text.matchAll(LET_PATTERN_ALL)]
        for (const m of fnMatches)  functions.set(m[1], m[2])
        for (const m of letMatches) variables.add(m[1])
        currentSession.inputs.push(text)
        currentSession.scripts.push({ name: file.name, fnCount: fnMatches.length, letCount: letMatches.length })
        saveCurrentSession()
        updateVariables()
        updateFunctions()
        addScriptItem(file.name, fnMatches.length, letMatches.length, false)
      } else {
        addScriptItem(file.name, 0, 0, true)
      }
    } catch {
      addScriptItem(file.name, 0, 0, true)
    }
    scriptsFileInput.value = ''
  })
  document.getElementById('currencies-panel-btn')!.addEventListener('click', () => showPopup('currencies-popup'))
  document.getElementById('currencies-popup-close')!.addEventListener('click', () => hidePopup('currencies-popup'))
  document.getElementById('currencies-popup-backdrop')!.addEventListener('click', () => hidePopup('currencies-popup'))

  // Info popup
  document.getElementById('info-popup-close')!.addEventListener('click', hideInfoPopup)
  document.getElementById('info-popup-backdrop')!.addEventListener('click', hideInfoPopup)
  document.getElementById('vars-help-btn')!.addEventListener('click', () => {
    showInfoPopup('Variables', 'Define variables with let name = expression to store a value for reuse. Tap a variable to insert it into your expression.', 'https://numbat.dev/docs/basics/variables/')
  })
  document.getElementById('functions-help-btn')!.addEventListener('click', () => {
    showInfoPopup('Functions', 'Define functions with fn name(params) = expression. Tap a function to insert it at the cursor.', 'https://numbat.dev/docs/basics/functions/')
  })
  document.getElementById('currencies-help-btn')!.addEventListener('click', () => {
    showInfoPopup('Currencies', 'Exchange rates come from the European Central Bank. The app includes a set of rates, and gets newer ones when you are online. Use currency codes in expressions — for example "100 USD to EUR" or "50 GBP + 30 CHF to EUR".')
  })
  document.getElementById('units-help-btn')!.addEventListener('click', () => {
    showInfoPopup('Units', 'Units can be used in expressions and conversions — for example "1 km to mi" or "9.81 m/s^2 * 80 kg to N". Tap any unit to insert it at the cursor.', 'https://numbat.dev/docs/prelude/list-units/')
  })
  document.getElementById('dimensions-help-btn')!.addEventListener('click', () => {
    showInfoPopup('Dimensions', 'Dimensions are physical quantity types used in type annotations — for example "let x: Length = 5 m" or "fn speed(d: Length, t: Time) -> Velocity = d / t". Tap a dimension to insert it at the cursor.', 'https://numbat.dev/docs/advanced/dimension-definitions/')
  })
  document.getElementById('scripts-help-btn')!.addEventListener('click', () => {
    showInfoPopup('Scripts', 'Upload Numbat script files (.nbt) to load function and variable definitions into the current session. Uploaded scripts appear here; their functions appear in the Functions panel.', 'https://numbat.dev/docs/examples/example-numbat_syntax/')
  })

  // Confirm popup
  document.getElementById('confirm-popup-close')!.addEventListener('click', hideConfirmPopup)
  document.getElementById('confirm-popup-backdrop')!.addEventListener('click', hideConfirmPopup)
  document.getElementById('confirm-popup-cancel')!.addEventListener('click', hideConfirmPopup)
  document.getElementById('confirm-popup-ok')!.addEventListener('click', () => {
    const callback = confirmCallback
    hideConfirmPopup()
    if (callback) callback()
  })

  // About popup
  document.getElementById('about-btn')!.addEventListener('click', () => showPopup('about-popup'))
  document.getElementById('about-popup-close')!.addEventListener('click', () => hidePopup('about-popup'))
  document.getElementById('about-popup-backdrop')!.addEventListener('click', () => hidePopup('about-popup'))
  document.getElementById('about-reset-btn')!.addEventListener('click', () => {
    showConfirmPopup(
      'Reset app data',
      'This will erase all sessions, variables, and cached data. The app will reload.',
      doResetAppData,
      'Reset'
    )
  })

  // Session action buttons
  document.getElementById('clear-btn')!.addEventListener('click', () => {
    showConfirmPopup('Clear session', 'Clear all output and history for this session?', doClear, 'Clear')
  })
  document.getElementById('reset-btn')!.addEventListener('click', () => {
    showConfirmPopup('Reset', 'Clear all output, variables, and functions, and start fresh?', doReset, 'Reset')
  })

  document.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      if (openPopups.length === 0) closeMobileSidebar()
      hideConfirmPopup(); hideInfoPopup(); hidePopup('about-popup'); hidePopup('units-popup'); hidePopup('dimensions-popup'); hidePopup('functions-popup'); hidePopup('currencies-popup'); hidePopup('scripts-popup')
    }
    if (e.key === 'Tab' && openPopups.length > 0) {
      const topId = openPopups[openPopups.length - 1]
      trapFocus(e, document.getElementById(topId)!)
    }
  })

  // Mobile sidebar buttons
  const sidebar = document.getElementById('variables')!
  document.getElementById('mobile-vars-btn')!.addEventListener('click', () => {
    sidebar.classList.add('mobile-open')
    sidebarMiddle.scrollTop = 0
  })
  document.getElementById('mobile-units-btn')!.addEventListener('click', () => {
    showPopup('units-popup')
  })
  document.getElementById('mobile-dimensions-btn')!.addEventListener('click', () => {
    showPopup('dimensions-popup')
  })
  document.getElementById('mobile-functions-btn')!.addEventListener('click', () => {
    showPopup('functions-popup')
  })
  document.getElementById('mobile-scripts-btn')!.addEventListener('click', () => {
    showPopup('scripts-popup')
  })
  document.getElementById('mobile-currencies-btn')!.addEventListener('click', () => {
    showPopup('currencies-popup')
  })
  document.getElementById('mobile-sidebar-close')!.addEventListener('click', () => {
    sidebar.classList.remove('mobile-open')
  })

  // Sidebar collapse (desktop)
  const appEl = document.getElementById('app')!
  const collapseBtn = document.getElementById('sidebar-collapse-btn')!
  collapseBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed')
    appEl.classList.toggle('sidebar-collapsed')
    const isCollapsed = sidebar.classList.contains('collapsed')
    collapseBtn.textContent = isCollapsed ? '‹' : '›'
    collapseBtn.title = isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'
    collapseBtn.setAttribute('aria-label', isCollapsed ? 'Expand sidebar' : 'Collapse sidebar')
  })

  // Number row and shortcut buttons
  function handleShortcutClick(e: MouseEvent): void {
    const btn = (e.target as Element).closest('.shortcut') as HTMLElement | null
    if (!btn) return
    insertIntoInput(btn.dataset['insert'] ?? '')
  }
  document.getElementById('keys')!.addEventListener('click', handleShortcutClick)

  // New session button (in tab bar)
  document.getElementById('new-session-btn')!.addEventListener('click', () => startNewSession())

  // Session dropdown (mobile)
  sessionSelect.addEventListener('change', () => {
    replaySession(parseInt(sessionSelect.value))
  })

  // Input history navigation via arrow keys
  input.addEventListener('keydown', (e: KeyboardEvent) => {
    const inputs = historyInputs()
    if (e.key === 'ArrowUp') {
      if (inputs.length === 0) return
      e.preventDefault()
      if (historyIndex === -1) historyDraft = input.value
      historyIndex = Math.min(historyIndex + 1, inputs.length - 1)
      input.value = inputs[inputs.length - 1 - historyIndex]
      input.setSelectionRange(input.value.length, input.value.length)
    } else if (e.key === 'ArrowDown') {
      if (historyIndex === -1) return
      e.preventDefault()
      historyIndex--
      input.value = historyIndex === -1
        ? historyDraft
        : inputs[inputs.length - 1 - historyIndex]
      input.setSelectionRange(input.value.length, input.value.length)
    }
  })
  input.addEventListener('input', () => { historyIndex = -1 })

  // History navigation buttons (for mobile)
  document.getElementById('history-prev')!.addEventListener('click', () => {
    const inputs = historyInputs()
    if (inputs.length === 0) return
    if (historyIndex === -1) historyDraft = input.value
    historyIndex = Math.min(historyIndex + 1, inputs.length - 1)
    input.value = inputs[inputs.length - 1 - historyIndex]
    input.focus()
    input.setSelectionRange(input.value.length, input.value.length)
  })

  document.getElementById('history-next')!.addEventListener('click', () => {
    if (historyIndex === -1) return
    const inputs = historyInputs()
    historyIndex--
    input.value = historyIndex === -1
      ? historyDraft
      : inputs[inputs.length - 1 - historyIndex]
    input.focus()
    input.setSelectionRange(input.value.length, input.value.length)
  })

  form.addEventListener('submit', (event: SubmitEvent) => {
    event.preventDefault()

    const query = input.value.trim()
    if (!query) return

    resetHistory()

    let result  = ''
    let isError = false

    try {
      const cmdResult = numbat.try_run_command(query)

      if (cmdResult.is_command) {
        if (cmdResult.should_reset) {
          doReset()
          return
        }
        if (cmdResult.should_clear) {
          doClear()
          return
        }
        result = formatCommandOutput(cmdResult.output ?? '(command executed)')
        currentSession.inputs.push(query)
        saveCurrentSession()
      } else {
        const interpreterOutput = numbat.interpret(query)
        // Save only after Numbat returns: an input that stops it (endless
        // recursion) would otherwise stop it again on every reload
        currentSession.inputs.push(query)
        saveCurrentSession()
        result  = sanitizeNumbatHtml(interpreterOutput.output)
        isError = interpreterOutput.is_error

        if (!isError) {
          const letMatch = query.match(LET_PATTERN)
          if (letMatch) { variables.add(letMatch[1]); updateVariables() }
          const fnMatch = query.match(FN_PATTERN)
          if (fnMatch) { functions.set(fnMatch[1], fnMatch[2]); updateFunctions() }
        }
      }
    } catch (err) {
      result  = describeCrash(err)
      isError = true
    }

    appendEntry(query, result, isError)
    input.value = ''
  })

  input.focus()
}

// ── PWA update ────────────────────────────────────────────────────────────────

const aboutCheckBtn = document.getElementById('about-check-btn') as HTMLButtonElement
const aboutUpdateBtn = document.getElementById('about-update-btn') as HTMLButtonElement

;(document.getElementById('about-version') as HTMLSpanElement).textContent = __APP_VERSION__

let updateAvailable = false

const updateSW = registerSW({
  onNeedRefresh() {
    updateAvailable = true
    aboutCheckBtn.hidden = true
    aboutUpdateBtn.hidden = false
  },
})

aboutCheckBtn.addEventListener('click', async () => {
  aboutCheckBtn.textContent = 'Checking…'
  aboutCheckBtn.disabled = true
  try {
    const reg = await navigator.serviceWorker.getRegistration()
    await reg?.update()
  } catch {
    // Offline, or the server is unavailable: allow another try
  }
  if (!updateAvailable) {
    aboutCheckBtn.textContent = 'Check for update'
    aboutCheckBtn.disabled = false
  }
})

aboutUpdateBtn.addEventListener('click', () => {
  void updateSW(true)
})

// ── Reset app data ────────────────────────────────────────────────────────────

function doResetAppData(): void {
  void (async () => {
    localStorage.clear()
    const regs = await navigator.serviceWorker.getRegistrations()
    await Promise.all(regs.map(r => r.unregister()))
    const cacheNames = await caches.keys()
    await Promise.all(cacheNames.map(n => caches.delete(n)))
    location.reload()
  })()
}

main()

// ── Key sets ─────────────────────────────────────────────────────────────────
// The insert keys are split into switchable sets (tabs), each one tab stop with
// arrow-key movement between its keys. The chosen set is remembered per browser.

function setupKeysets(): void {
  const KEYSET_KEY = 'calcite-keyset'
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('#keyset-tabs [role="tab"]'))
  const panels = Array.from(document.querySelectorAll<HTMLElement>('#keys .keyset'))

  function select(name: string, focusTab = false): void {
    for (const tab of tabs) {
      const on = tab.dataset['set'] === name
      tab.setAttribute('aria-selected', String(on))
      tab.tabIndex = on ? 0 : -1
      if (on && focusTab) tab.focus()
    }
    for (const panel of panels) panel.hidden = panel.dataset['set'] !== name
    try {
      localStorage.setItem(KEYSET_KEY, name)
    } catch {
      // Storage unavailable: the choice just isn't remembered
    }
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => select(tab.dataset['set']!))
    tab.addEventListener('keydown', (e: KeyboardEvent) => {
      const i = tabs.indexOf(tab)
      const next =
        e.key === 'ArrowRight' ? tabs[(i + 1) % tabs.length]
        : e.key === 'ArrowLeft' ? tabs[(i - 1 + tabs.length) % tabs.length]
        : e.key === 'Home' ? tabs[0]
        : e.key === 'End' ? tabs[tabs.length - 1]
        : null
      if (!next) return
      e.preventDefault()
      select(next.dataset['set']!, true)
    })
  }

  // Roving tabindex: one key per set is tabbable; arrows move between keys
  for (const panel of panels) {
    const keys = Array.from(panel.querySelectorAll<HTMLButtonElement>('.shortcut'))
    keys.forEach((key, i) => { key.tabIndex = i === 0 ? 0 : -1 })
    panel.addEventListener('keydown', (e: KeyboardEvent) => {
      const i = keys.indexOf(e.target as HTMLButtonElement)
      if (i < 0) return
      const next =
        e.key === 'ArrowRight' || e.key === 'ArrowDown' ? keys[Math.min(i + 1, keys.length - 1)]
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? keys[Math.max(i - 1, 0)]
        : e.key === 'Home' ? keys[0]
        : e.key === 'End' ? keys[keys.length - 1]
        : null
      if (!next) return
      e.preventDefault()
      keys[i].tabIndex = -1
      next.tabIndex = 0
      next.focus()
    })
  }

  let saved: string | null = null
  try {
    saved = localStorage.getItem(KEYSET_KEY)
  } catch {
    // Storage unavailable: start on numbers
  }
  select(tabs.some(t => t.dataset['set'] === saved) ? saved! : 'numbers')
}
