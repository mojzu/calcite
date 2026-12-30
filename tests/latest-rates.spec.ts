import { test, expect, type Page, type Request } from '@playwright/test'

const API = 'https://data-api.ecb.europa.eu/**'
const OTHERS = { GBP: '0.8', JPY: '170', CHF: '0.9', SEK: '11', NOK: '12' }
const included = (date: string, usd: string): string =>
  `<Cube time='${date}'><Cube currency='USD' rate='${usd}'/>` + Object.entries(OTHERS)
    .map(([code, rate]) => `<Cube currency='${code}' rate='${rate}'/>`).join('') + '</Cube>'
const latest = (date: string, usd: string, others = Object.entries(OTHERS)): string => [
  'KEY,FREQ,CURRENCY,CURRENCY_DENOM,EXR_TYPE,EXR_SUFFIX,TIME_PERIOD,OBS_VALUE',
  'EXR.D.ARS.EUR.SP00.A,D,ARS,EUR,SP00,A,2020-10-30,91.5953',
  `EXR.D.USD.EUR.SP00.A,D,USD,EUR,SP00,A,${date},${usd}`,
  ...others.map(([code, rate]) => `EXR.D.${code}.EUR.SP00.A,D,${code},EUR,SP00,A,${date},${rate}`),
].join('\r\n')

async function mock(page: Page, csv: string | null, delay = 0): Promise<void> {
  await page.route('**/ecb-rates.xml', route =>
    route.fulfill({ contentType: 'application/xml', body: included('2026-04-17', '2') }))
  await page.route(API, async route => {
    await new Promise(resolve => setTimeout(resolve, delay))
    if (csv === null) await route.abort()
    else await route.fulfill({ contentType: 'text/csv', headers: { 'access-control-allow-origin': '*' }, body: csv })
  })
}

async function open(page: Page): Promise<void> {
  await page.goto('/')
  await expect(page.locator('#session-select option')).not.toHaveCount(0, { timeout: 15_000 })
}

async function runCalc(page: Page, expr: string): Promise<void> {
  await page.locator('#input').fill(expr)
  await page.locator('#input').press('Enter')
  await expect(page.locator('#input')).toHaveValue('')
}

const status = (page: Page) => page.locator('#currencies-status')
const result = (page: Page) => page.locator('.result').last()

test.use({ serviceWorkers: 'block' })

const notice = (page: Page) => page.locator('#rates-notice')

test('newer rates replace the included ones and stay for the next visit', async ({ page }) => {
  // The ECB stopped NOK: its old rate must not appear under the new date
  await mock(page, latest('2026-04-20', '4', Object.entries(OTHERS).filter(([code]) => code !== 'NOK')))
  await open(page)
  await expect(status(page)).toContainText('20 Apr 2026')
  await runCalc(page, '100 USD to EUR')
  await expect(result(page)).toContainText('25 €')
  await expect(page.locator('.currency-chip .chip-code')).toHaveText(['CHF', 'EUR', 'GBP', 'JPY', 'SEK', 'USD'])

  await page.unroute(API)
  await page.route(API, route => route.abort())
  await page.reload()
  await expect(status(page)).toContainText('20 Apr 2026')
  await expect(page.locator('.result').first()).toContainText('25 €')
})

test('late rates apply at once when the page was not used', async ({ page }) => {
  await mock(page, null)
  await open(page)
  await runCalc(page, '100 USD to EUR')
  await expect(result(page)).toContainText('50 €')
  await page.unroute(API)
  await mock(page, latest('2026-04-20', '4'), 2000)
  await page.reload()
  await expect(result(page)).toContainText('50 €')

  // Another window changed the stored session: this window must not replace it
  const changed = await page.evaluate(() => {
    const sessions = JSON.parse(localStorage.getItem('calcite-sessions')!)
    sessions[0].inputs.push('let other = 1')
    localStorage.setItem('calcite-sessions', JSON.stringify(sessions))
    return localStorage.getItem('calcite-sessions')
  })
  await expect(result(page)).toContainText('25 €', { timeout: 10_000 })
  await expect(status(page)).toContainText('20 Apr 2026')
  await expect(notice(page)).toBeHidden()
  await expect(page.locator('.entry')).toHaveCount(1)
  expect(await page.evaluate(() => localStorage.getItem('calcite-sessions'))).toBe(changed)
  await expect(page.locator('#output')).toHaveAttribute('aria-live', 'polite')
})

test('late rates wait for the user when the page is in use', async ({ page }) => {
  await mock(page, latest('2026-04-20', '4'), 3000)
  await open(page)
  await runCalc(page, 'let start = now()')
  await runCalc(page, '100 USD to EUR')
  await page.locator('.tab-label').first().dblclick()
  await page.locator('.tab-rename-input').fill('Holi')
  const before = await page.locator('#output').innerHTML()

  await expect(notice(page)).toContainText('20 Apr 2026', { timeout: 10_000 })
  expect(await page.locator('#output').innerHTML()).toBe(before)
  await expect(page.locator('.tab-rename-input')).toBeFocused()
  await expect(status(page)).toContainText('17 Apr 2026')

  await page.locator('#input').fill('1 + ')
  await page.locator('#rates-notice-btn').click()
  await expect(result(page)).toContainText('25 €')
  await expect(status(page)).toContainText('20 Apr 2026')
  await expect(notice(page)).toBeHidden()
  await expect(page.locator('#input')).toHaveValue('1 + ')
})

test('late rates do not remove definitions that remain after Clear', async ({ page }) => {
  await mock(page, latest('2026-04-20', '4'), 3000)
  await open(page)
  const answered = page.waitForEvent('requestfinished', request => request.url().includes('data-api.ecb'))
  await runCalc(page, 'let price = 100 USD')
  await page.locator('#input').fill('clear')
  await page.locator('#input').press('Enter')
  await runCalc(page, 'price to EUR')
  await answered
  await expect.poll(() => page.evaluate(() => localStorage.getItem('calcite-latest-rates'))).not.toBeNull()
  await expect(notice(page)).toBeHidden()
  await runCalc(page, 'price to EUR')
  await expect(result(page)).toContainText('50 €')
  await expect(status(page)).toContainText('17 Apr 2026')

  await page.locator('#new-session-btn').click()
  await runCalc(page, '100 USD to EUR')
  await expect(result(page)).toContainText('25 €')
})

for (const [name, csv] of [
  ['incomplete', latest('2026-04-20', '4', [])],
  ['older', latest('2026-04-16', '4')],
  ['damaged', '<html>Service unavailable</html>'],
  ['no', null],
] as const) {
  test(`the included rates stay with ${name} data from the ECB`, async ({ page }) => {
    await mock(page, csv)
    const isApi = (request: Request): boolean => request.url().includes('data-api.ecb')
    const answered = csv === null
      ? page.waitForEvent('requestfailed', isApi)
      : page.waitForEvent('requestfinished', isApi)
    await open(page)
    await answered
    await runCalc(page, '100 USD to EUR')
    await expect(result(page)).toContainText('50 €')
    await expect(status(page)).toContainText('17 Apr 2026')
  })
}
