/**
 *  Entry for the CommonJS and UMD builds only. ESM is built from `./main.js`.
 *
 *  A CommonJS module with both a default and a named export becomes
 *  `{ default, askForPromise }`, so `new (require('...'))()` stops working.
 *  This entry has a default export only, which keeps the module — and the UMD
 *  global — the controller function itself. The re-exported dependencies are
 *  attached to it as properties, so `const { askForPromise } = require('...')`
 *  works as well.
 *
 *  Every dependency re-exported from `./main.js` should be added here too.
 */
import VisualController, { askForPromise } from './main.js'

VisualController.askForPromise = askForPromise

export default VisualController
