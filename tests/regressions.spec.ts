import { test, expect, type Page } from '@playwright/test'

async function waitForInit(page: Page): Promise<void> {
  await expect(page.locator('.entry.init-msg')).toHaveCount(0, { timeout: 15_000 })
  await expect(page.locator('#session-select option')).not.toHaveCount(0, { timeout: 15_000 })
}

async function runCalc(page: Page, expr: string): Promise<void> {
  await page.locator('#input').fill(expr)
  await page.locator('#input').press('Enter')
  await expect(page.locator('#input')).toHaveValue('')
}

async function open(page: Page): Promise<void> {
  await page.goto('/')
  await waitForInit(page)
}

// ── Sessions ──────────────────────────────────────────────────────────────────

test('renaming a session keeps the inputs entered since its tab was drawn', async ({ page }) => {
  await open(page)
  await runCalc(page, '1 + 1')
  await runCalc(page, '2 + 2')

  await page.locator('.tab.active .tab-label').dblclick()
  await page.locator('.tab-rename-input').fill('Budget')
  await page.locator('.tab-rename-input').press('Enter')

  await page.reload()
  await waitForInit(page)
  await expect(page.locator('.tab.active .tab-label')).toHaveText('Budget')
  await expect(page.locator('.query')).toHaveText(['1 + 1', '2 + 2'])
})

test('a named session stays when it is empty, until its tab is closed', async ({ page }) => {
  await open(page)
  await page.locator('.tab.active .tab-label').dblclick()
  await page.locator('.tab-rename-input').fill('Budget')
  await page.locator('.tab-rename-input').press('Enter')
  await page.locator('#new-session-btn').click()
  const budget = page.locator('.tab', { hasText: 'Budget' })
  await expect(budget).toHaveCount(1)

  await budget.locator('.tab-label').click()
  await expect(page.locator('.tab.active')).toContainText('Budget')
  await budget.locator('.tab-close').click()
  await expect(budget).toHaveCount(0)
})

test('repeated resets do not collect empty tabs', async ({ page }) => {
  await open(page)
  for (let i = 0; i < 3; i++) await runCalc(page, 'reset')
  await expect(page.locator('.tab')).toHaveCount(1)
})

for (const stored of ['null', '{}', '[null]', '[{"id":1,"label":"a"}]']) {
  test(`starts when the stored sessions are ${stored}`, async ({ page }) => {
    await page.addInitScript(value => {
      if (sessionStorage.getItem('seeded')) return
      sessionStorage.setItem('seeded', '1')
      localStorage.setItem('calcite-sessions', value)
    }, stored)
    await open(page)
    await runCalc(page, '1 + 1')
    await expect(page.locator('.result').last()).toContainText('2')
  })
}

test('calculates when storage is full', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => { throw new DOMException('full', 'QuotaExceededError') }
  })
  await page.goto('/')
  await expect(page.locator('#currencies-status')).not.toHaveClass(/currencies-loading/, { timeout: 15_000 })
  await runCalc(page, '20 + 3')
  await expect(page.locator('.result').last()).toContainText('23')
  await expect(page.locator('.storage-notice')).toHaveCount(1)

  // The sessions stay available until the page closes
  await page.locator('#new-session-btn').click()
  await runCalc(page, '1 + 1')
  await page.locator('.tab:not(.active) .tab-label').click()
  await expect(page.locator('.query')).toHaveText(['20 + 3'])
})

// ── Numbat results ────────────────────────────────────────────────────────────

test('ans is the last result, not the last variable in the sidebar', async ({ page }) => {
  await open(page)
  await runCalc(page, '20 + 3')
  await runCalc(page, 'let y = 7')
  await expect(page.locator('#variables-list .var-item')).toHaveCount(1)
  await runCalc(page, 'ans')
  await expect(page.locator('.result').last()).toContainText('23')
})

test('ans is not a built-in constant in a new session', async ({ page }) => {
  await open(page)
  await runCalc(page, 'ans')
  await expect(page.locator('.entry').last()).toHaveClass(/error/)
})

test('HTML in an error message is shown as text', async ({ page }) => {
  await open(page)
  await runCalc(page, 'error("<img src=x>")')
  const result = page.locator('.result').last()
  await expect(result).toContainText('<img src=x>')
  await expect(result.locator('img')).toHaveCount(0)
})

test('variables and functions with Unicode names or type parameters are listed', async ({ page }) => {
  await open(page)
  await runCalc(page, 'let Δt = 3 s')
  await runCalc(page, 'fn same<T>(x: T) -> T = x')
  await expect(page.locator('#variables-list .var-name')).toHaveText(['Δt'])
  await expect(page.locator('#functions-list .fn-name')).toHaveText(['same'])
})

test('built-in functions stay after a reload and a user function', async ({ page }) => {
  await open(page)
  await runCalc(page, 'fn f(x) = x')
  await expect(page.locator('#builtin-functions-section')).toBeAttached()
  await page.reload()
  await waitForInit(page)
  await expect(page.locator('#builtin-functions-section')).toBeAttached()
})

// ── Input ─────────────────────────────────────────────────────────────────────

test('keys and popups insert at the cursor and return the focus to the input', async ({ page }) => {
  await open(page)
  const input = page.locator('#input')
  await input.fill('(1+2)*4')
  await input.evaluate((el: HTMLInputElement) => el.setSelectionRange(2, 2))
  await page.locator('[data-insert="7"]').click()
  await expect(input).toHaveValue('(17+2)*4')

  await input.fill('5  to m')
  await input.evaluate((el: HTMLInputElement) => el.setSelectionRange(2, 2))
  await page.locator('#units-panel-btn').click()
  await page.locator('.unit-chip[title="kilometre"]').click()
  await expect(input).toHaveValue('5 km to m')
  await expect(input).toBeFocused()
})

test('a key does not replace text that was selected before the focus left', async ({ page }) => {
  await open(page)
  const input = page.locator('#input')
  await input.fill('(1+2)*4')
  await input.selectText()
  await page.locator('[data-insert="7"]').focus()
  await page.keyboard.press('Enter')
  await expect(input).toHaveValue('(1+2)*47')
})

test('Escape closes a popup first, then the mobile sidebar', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 740 })
  await open(page)
  const sidebar = page.locator('#variables')
  await page.locator('#mobile-vars-btn').click()
  await page.locator('#vars-help-btn').click()
  await page.keyboard.press('Escape')
  await expect(page.locator('#info-popup')).toBeHidden()
  await expect(sidebar).toHaveClass(/mobile-open/)
  await page.keyboard.press('Escape')
  await expect(sidebar).not.toHaveClass(/mobile-open/)
})

test('history skips uploaded scripts and is not reset by a modifier key', async ({ page }) => {
  await open(page)
  const input = page.locator('#input')
  for (const q of ['1', '2', '3']) await runCalc(page, q)
  await page.locator('#scripts-file-input').setInputFiles({
    name: 'a.nbt', mimeType: 'text/plain', buffer: Buffer.from('let q = 5\nlet r = 6\n'),
  })
  await expect(page.locator('#variables-list .var-item')).toHaveCount(2)
  await input.press('ArrowUp')
  await expect(input).toHaveValue('3')
  await input.press('ArrowUp')
  await input.press('Shift')
  await input.press('ArrowUp')
  await expect(input).toHaveValue('1')
})

test('Enter while the app loads does not reload the page', async ({ page }) => {
  await page.route('**/*.wasm', async route => {
    await new Promise(resolve => setTimeout(resolve, 1500))
    await route.continue()
  })
  await page.goto('/')
  await page.locator('#input').fill('1 + 1')
  await page.locator('#input').press('Enter')
  await waitForInit(page)
  expect(new URL(page.url()).search).toBe('')
  await expect(page.locator('#input')).toHaveValue('1 + 1')
})

// ── Layout ────────────────────────────────────────────────────────────────────

for (const width of [320, 360]) {
  test(`fits a ${width} px wide phone`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 })
    await open(page)
    await runCalc(page, `"${'x'.repeat(80)}"`)
    const overflow = await page.evaluate(() =>
      ['#shortcuts', '#output'].map(s => {
        const el = document.querySelector(s)!
        return el.scrollWidth - el.clientWidth
      }).concat(document.documentElement.scrollWidth - window.innerWidth)
    )
    expect(Math.max(...overflow)).toBeLessThanOrEqual(0)
  })
}

// ── Offline and updates ───────────────────────────────────────────────────────

test('currencies work offline after one visit, also with old rates', async ({ page, context }) => {
  await open(page)
  await page.evaluate(() => navigator.serviceWorker.ready)
  await expect.poll(() => page.evaluate(async () =>
    (await (await caches.open('exchange-rates')).keys()).length)).toBe(1)
  await page.evaluate(async () => {
    const cache = await caches.open('exchange-rates')
    const [key] = await cache.keys()
    const old = (await cache.match(key))!
    const headers = new Headers(old.headers)
    headers.set('date', new Date(Date.now() - 3 * 86_400_000).toUTCString())
    await cache.put(key, new Response(await old.text(), { headers }))
  })

  await context.setOffline(true)
  await page.reload()
  await waitForInit(page)
  await runCalc(page, '100 USD to EUR')
  await expect(page.locator('.result').last()).toContainText('€')
})

test('online, new rates replace the cached ones at once', async ({ page }) => {
  await open(page)
  await page.evaluate(() => navigator.serviceWorker.ready)
  await expect.poll(() => page.evaluate(async () =>
    (await (await caches.open('exchange-rates')).keys()).length)).toBe(1)
  await page.evaluate(async () => {
    const cache = await caches.open('exchange-rates')
    await cache.put('/ecb-rates.xml', new Response(
      "<Cube time='2001-01-01'><Cube currency='USD' rate='2'/></Cube>"))
  })
  await page.reload()
  await waitForInit(page)
  await expect(page.locator('#currencies-status')).toContainText('European Central Bank rates')
  await expect(page.locator('#currencies-status')).not.toContainText('2001')
})

test.describe('slow rates', () => {
  test.use({ serviceWorkers: 'block' })

  test('the app starts without them and applies them when they arrive', async ({ page }) => {
    await open(page)
    await runCalc(page, '100 USD to EUR')
    await page.route('**/ecb-rates.xml', async route => {
      await new Promise(resolve => setTimeout(resolve, 8000))
      await route.continue()
    })
    await page.reload()
    await waitForInit(page)
    await expect(page.locator('.entry.error')).toHaveCount(1)
    await expect(page.locator('.result').last()).toContainText('€', { timeout: 10_000 })
    await expect(page.locator('.entry')).toHaveCount(1)
  })
})

test('a failed update check can be tried again', async ({ page }) => {
  await open(page)
  await page.evaluate(() => navigator.serviceWorker.ready)
  await page.evaluate(() => {
    ServiceWorkerRegistration.prototype.update = () => Promise.reject(new TypeError('offline'))
  })
  await page.locator('#about-btn').click()
  await page.locator('#about-check-btn').click()
  await expect(page.locator('#about-check-btn')).toHaveText('Check for update')
  await expect(page.locator('#about-check-btn')).toBeEnabled()
})
