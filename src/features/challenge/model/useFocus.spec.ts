import { describe, it, expect } from 'vitest'
import useFocus from './useFocus'

describe('useFocus model', () => {
  it('should have initial state', () => {
    expect(useFocus.getState().focused).toBe(true)
  })

  it('should set focus', () => {
    useFocus.getState().setFocus(false)
    expect(useFocus.getState().focused).toBe(false)
    
    useFocus.getState().setFocus(true)
    expect(useFocus.getState().focused).toBe(true)
  })
})
