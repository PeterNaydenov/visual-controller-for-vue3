// @vitest-environment node

// Checks the public shape of the built bundles in `dist/`, the way consumers
// load them. Run `npm run build` first if the source has changed.

import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const require = createRequire(import.meta.url)
const askForPromise = require('ask-for-promise')


describe('Built bundles', () => {

  it('ESM: default export and named askForPromise', async () => {
    const esm = await import('../dist/visual-controller-for-vue3.esm.mjs')
    expect(Object.keys(esm).sort()).toEqual(['askForPromise', 'default'])
    expect(new esm.default().list()).toEqual([])
    expect(esm.askForPromise().done).toBeTypeOf('function')
  })

  it('CommonJS: the module is the controller, askForPromise is a property', () => {
    const VisualController = require('../dist/visual-controller-for-vue3.cjs')
    expect(VisualController).toBeTypeOf('function')
    expect(new VisualController().list()).toEqual([])
    expect(VisualController.askForPromise).toBe(askForPromise)
  })

  it('UMD: the global is the controller, askForPromise is a property', () => {
    const file = new URL('../dist/visual-controller-for-vue3.umd.js', import.meta.url)
    const page = { vue: require('vue'), askForPromise }
    runInNewContext(readFileSync(file, 'utf8'), page)
    expect(page.VisualController).toBeTypeOf('function')
    expect(new page.VisualController().list()).toHaveLength(0)
    expect(page.VisualController.askForPromise).toBe(askForPromise)
  })
})
