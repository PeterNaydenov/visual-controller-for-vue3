import askForPromise = require('ask-for-promise')
import type { VisualControllerInstance } from './main.d.cts'

interface VisualControllerFactory {
    (dependencies?: any): VisualControllerInstance
    new (dependencies?: any): VisualControllerInstance
    askForPromise: typeof askForPromise
}

declare const VisualController: VisualControllerFactory

export = VisualController
