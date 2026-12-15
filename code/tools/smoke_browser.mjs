import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

if (!process.env.PLAYWRIGHT_MODULE) {
  throw new Error('PLAYWRIGHT_MODULE must point to the installed Playwright index.mjs')
}

const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href)

const cases = [
  {
    name: 'committed standalone HTML',
    url: pathToFileURL(resolve('love-flower-standalone.html')).href,
    screenshot: '../artifacts/standalone-file.png',
  },
  {
    name: 'freshly rebuilt standalone HTML',
    url: pathToFileURL(resolve('dist-single/index.html')).href,
    screenshot: '../artifacts/standalone-rebuilt.png',
  },
  {
    name: 'regular Vite production preview',
    url: 'http://127.0.0.1:4173/',
    screenshot: '../artifacts/vite-production-preview.png',
  },
]

const browser = await chromium.launch({
  headless: true,
  args: [
    '--no-sandbox',
    '--enable-webgl',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--disable-gpu-sandbox',
    '--enable-unsafe-swiftshader',
  ],
})

const failures = []

try {
  for (const testCase of cases) {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 900 },
      deviceScaleFactor: 1,
    })
    const errors = []
    let readyMessage = null

    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
      if (message.text().startsWith('[flower]')) readyMessage = message.text()
    })

    try {
      await page.goto(testCase.url, { waitUntil: 'load', timeout: 60000 })
      await page.waitForFunction(
        () => {
          const canvas = document.querySelector('canvas')
          return Boolean(canvas && canvas.width > 0 && canvas.height > 0)
        },
        null,
        { timeout: 30000 },
      )

      await page.waitForFunction(
        () => Boolean(document.querySelector('canvas')),
        null,
        { timeout: 30000 },
      )

      // The app logs this only after all font faces are processed and the flower data is built.
      const startedAt = Date.now()
      while (!readyMessage && Date.now() - startedAt < 90000) {
        await page.waitForTimeout(250)
      }
      if (!readyMessage) throw new Error('Flower initialization did not complete within 90 seconds')

      // Allow React Three Fiber a few frames to render the initialized scene.
      await page.waitForTimeout(1500)

      const state = await page.evaluate(() => {
        const canvas = document.querySelector('canvas')
        const gl = canvas?.getContext('webgl2') || canvas?.getContext('webgl')
        return {
          title: document.title,
          author: document.querySelector('meta[name="author"]')?.content || null,
          canvasWidth: canvas?.width || 0,
          canvasHeight: canvas?.height || 0,
          webgl: Boolean(gl),
          contextLost: gl ? gl.isContextLost() : true,
        }
      })

      if (state.title !== 'Love Words Flower') {
        throw new Error(`Unexpected document title: ${state.title}`)
      }
      if (state.author !== 'Aman Goyanka') {
        throw new Error(`Missing or incorrect author metadata: ${state.author}`)
      }
      if (!state.webgl || state.contextLost) {
        throw new Error('A working WebGL context was not available')
      }
      if (errors.length) {
        throw new Error(`Browser errors:\n${errors.join('\n')}`)
      }

      try {
        await page.screenshot({ path: testCase.screenshot, fullPage: false, timeout: 8000, animations: 'disabled' })
      } catch (screenshotError) {
        console.warn(`WARN: ${testCase.name} passed runtime checks, but screenshot capture failed: ${screenshotError.message}`)
      }
      console.log(`PASS: ${testCase.name} — ${readyMessage}; ${JSON.stringify(state)}`)
    } catch (error) {
      failures.push(`${testCase.name}: ${error.stack || error.message}`)
      console.error(`FAIL: ${testCase.name}`, error)
    } finally {
      await page.close()
    }
  }
} finally {
  await browser.close()
}

if (failures.length) {
  throw new Error(failures.join('\n\n'))
}

console.log('All standalone and regular production browser smoke tests passed.')
