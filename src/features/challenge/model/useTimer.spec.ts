import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest'
import useTimer from './useTimer'

describe('useTimer model', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    useTimer.getState().reset(60)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('should have initial state', () => {
    const state = useTimer.getState()
    expect(state.timerId).toBe(0)
    expect(state.totalTime).toBe(60)
    expect(state.leftTime).toBe(60)
  })

  it('should start timer and decrease leftTime', () => {
    useTimer.getState().start()
    
    vi.advanceTimersByTime(1000)
    expect(useTimer.getState().leftTime).toBe(59)
    
    vi.advanceTimersByTime(2000)
    expect(useTimer.getState().leftTime).toBe(57)
  })

  it('should not start multiple timers', () => {
    useTimer.getState().start()
    const firstTimerId = useTimer.getState().timerId
    
    useTimer.getState().start()
    expect(useTimer.getState().timerId).toBe(firstTimerId)
  })

  it('should stop timer when leftTime reaches 0', () => {
    useTimer.getState().reset(2)
    useTimer.getState().start()
    
    vi.advanceTimersByTime(2000)
    expect(useTimer.getState().leftTime).toBe(0)
    expect(useTimer.getState().timerId).toBe(0)
  })

  it('should reset timer', () => {
    useTimer.getState().start()
    vi.advanceTimersByTime(1000)
    
    useTimer.getState().reset(30)
    expect(useTimer.getState().leftTime).toBe(30)
    expect(useTimer.getState().totalTime).toBe(30)
    expect(useTimer.getState().timerId).toBe(0)
  })
})
