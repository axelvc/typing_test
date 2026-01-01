/* eslint-disable import/prefer-default-export */
import '@testing-library/jest-dom/vitest'
import 'jest-styled-components'
import { vi } from 'vitest'
import '../__mocks__/zustand'

global.HTMLAudioElement.prototype.play = vi.fn()
global.Element.prototype.scrollTo = vi.fn()

const localStorageMock = (function () {
  let store: Record<string, string> = {}
  return {
    getItem: function (key: string) {
      return store[key] || null
    },
    setItem: function (key: string, value: string) {
      store[key] = value.toString()
    },
    clear: function () {
      store = {}
    },
    removeItem: function (key: string) {
      delete store[key]
    },
  }
})()

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
})
