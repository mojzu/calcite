import { readFileSync } from 'fs'
import { test, expect, type Page } from '@playwright/test'
import { initSync, Numbat, FormatType } from '../numbat-wasm-pkg/numbat_wasm.js'

// The reference lists are written by hand. Each entry must exist in the
// committed Numbat engine, also after `npm run update:numbat`.

let numbat: Numbat

test.beforeAll(() => {
  initSync({ module: readFileSync('numbat-wasm-pkg/numbat_wasm_bg.wasm') })
  numbat = Numbat.new(true, false, FormatType.Html)
})

async function names(page: Page, selector: string): Promise<string[]> {
  await page.goto('/')
  await expect(page.locator('#session-select option')).not.toHaveCount(0, { timeout: 15_000 })
  const found = await page.locator(selector).allTextContents()
  expect(found.length).toBeGreaterThan(5)
  return found
}

const fails = (code: string): boolean => numbat.interpret(code).is_error

test('each unit exists in Numbat', async ({ page }) => {
  const units = await names(page, '#units-section-body .unit-chip')
  expect(units.filter(unit => fails(`1 ${unit}`))).toEqual([])
})

test('each dimension exists in Numbat', async ({ page }) => {
  const dimensions = await names(page, '#dimensions-section-body .unit-chip')
  expect(dimensions.filter(dim => fails(`fn check_${dim}(x: ${dim}) = x`))).toEqual([])
})

test('each built-in function exists in Numbat', async ({ page }) => {
  const functions = await names(page, '#builtin-functions-body .unit-chip')
  expect(functions.filter(fn =>
    !numbat.try_run_command(`info ${fn}`).output.includes('Signature'))).toEqual([])
})

test('each built-in constant is a Numbat constant, not a unit', async ({ page }) => {
  const constants = await names(page, '#builtin-constants-body .var-name')
  expect(constants).toContain('g0')
  expect(constants.filter(name =>
    !numbat.try_run_command(`info ${name}`).output.includes('Variable'))).toEqual([])
})

test('a function without parameters is inserted complete', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#session-select option')).not.toHaveCount(0, { timeout: 15_000 })
  await page.locator('#functions-panel-btn').click()
  await page.locator('#builtin-functions-toggle').click()
  await page.locator('#builtin-functions-body .unit-chip', { hasText: 'today' }).click()
  await expect(page.locator('#input')).toHaveValue('today()')
})
