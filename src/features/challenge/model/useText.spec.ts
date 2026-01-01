import { vi, describe, it, expect, beforeEach } from 'vitest'
import useText from './useText'
import useTimer from './useTimer'
import * as audio from 'services/clickAudioService'
import getRandomWords from 'services/wordService'

vi.mock('services/wordService', () => ({
  default: vi.fn(() => [['h', 'e', 'l', 'l', 'o'], ['w', 'o', 'r', 'l', 'd']])
}))

vi.mock('services/clickAudioService', () => ({
  click: vi.fn(),
  error: vi.fn(),
  space: vi.fn()
}))

describe('useText model', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    useText.getState().reset()
    useTimer.getState().reset()
  })

  it('should have initial state', () => {
    const state = useText.getState()
    expect(state.words).toEqual([['h', 'e', 'l', 'l', 'o'], ['w', 'o', 'r', 'l', 'd']])
    expect(state.inputs).toEqual([''])
    expect(state.wrongs).toEqual([{}])
  })

  it('should start timer on first character', () => {
    const startSpy = vi.spyOn(useTimer.getState(), 'start')
    useText.getState().type('h')
    expect(startSpy).toHaveBeenCalled()
  })

  it('should not start timer if already started', () => {
    useTimer.setState({ timerId: 123 })
    const startSpy = vi.spyOn(useTimer.getState(), 'start')
    useText.getState().type('h')
    expect(startSpy).not.toHaveBeenCalled()
  })

  it('should update current input and play click sound', () => {
    useText.getState().type('h')
    expect(useText.getState().inputs[0]).toBe('h')
    expect(audio.click).toHaveBeenCalled()
  })

  it('should detect wrong characters and play error sound', () => {
    useText.getState().type('x')
    expect(useText.getState().inputs[0]).toBe('x')
    expect(useText.getState().wrongs[0][0]).toBe(true)
    expect(audio.error).toHaveBeenCalled()
  })

  it('should handle space and move to next word', () => {
    useText.getState().type('hello')
    useText.getState().type('hello ')
    
    expect(useText.getState().inputs).toEqual(['hello', ''])
    expect(useText.getState().wrongs).toHaveLength(2)
    expect(audio.space).toHaveBeenCalled()
  })

  it('should not move to next word if current input is empty', () => {
    useText.getState().type(' ')
    expect(useText.getState().inputs).toEqual([''])
  })

  it('should move to previous word', () => {
    // Setup: two words, second one is current
    useText.getState().type('hellx')
    useText.getState().type('hellx ')
    expect(useText.getState().inputs).toEqual(['hellx', ''])
    
    useText.getState().prevWord()
    expect(useText.getState().inputs).toEqual(['hellx'])
  })

  it('should not move to previous word if previous word is correct', () => {
    useText.getState().type('hello')
    useText.getState().type('hello ')
    expect(useText.getState().inputs).toEqual(['hello', ''])
    
    useText.getState().prevWord()
    expect(useText.getState().inputs).toEqual(['hello', ''])
  })

  it('should fetch more words when limit is reached', () => {
    // Mock getRandomWords to return a single word for simplicity in this test
    vi.mocked(getRandomWords).mockReturnValue([['n', 'e', 'w']])
    
    // We need to have few words left to trigger fetch
    // Current words: hello, world (2 words)
    // Limit is 10. So it should trigger every time we finish a word if total words < 10 + current index
    
    useText.getState().type('hello ')
    expect(getRandomWords).toHaveBeenCalledTimes(2) // 1 for initial + 1 for fetch
  })
})
