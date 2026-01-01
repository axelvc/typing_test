import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import useCapsLock from './useCapsLock'

describe('useCapsLock hook', () => {
  it('should initial capsLock as false', () => {
    const { result } = renderHook(() => useCapsLock())
    expect(result.current).toBe(false)
  })

  it('should update capsLock state on keyup', () => {
    const { result } = renderHook(() => useCapsLock())
    
    const event = new KeyboardEvent('keyup', {
      key: 'CapsLock',
    })
    // Mock getModifierState
    vi.spyOn(event, 'getModifierState').mockReturnValue(true)
    
    act(() => {
      window.dispatchEvent(event)
    })
    
    expect(result.current).toBe(true)
  })

  it('should ignore other keys until first CapsLock or any key after firstCheck', () => {
    const { result } = renderHook(() => useCapsLock())
    
    const event = new KeyboardEvent('keyup', {
      key: 'a',
    })
    vi.spyOn(event, 'getModifierState').mockReturnValue(true)
    
    act(() => {
      window.dispatchEvent(event)
    })
    
    // firstCheck is true, and key is not CapsLock, so it should return early
    expect(result.current).toBe(false)
    
    // Now press CapsLock
    const capsEvent = new KeyboardEvent('keyup', { key: 'CapsLock' })
    vi.spyOn(capsEvent, 'getModifierState').mockReturnValue(true)
    act(() => {
      window.dispatchEvent(capsEvent)
    })
    expect(result.current).toBe(true)
    
    // Now other keys should work because firstCheck is false
    const anotherEvent = new KeyboardEvent('keyup', { key: 'b' })
    vi.spyOn(anotherEvent, 'getModifierState').mockReturnValue(false)
    act(() => {
      window.dispatchEvent(anotherEvent)
    })
    expect(result.current).toBe(false)
  })
})
