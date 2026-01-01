import { useEffect, useRef } from 'react'
import useText from '../model/useText'
import * as S from './Challenge.style'
import useFocus from '../model/useFocus'

const BACKSPACE_KEY = 'Backspace'

interface InputProps {
  textRef: React.RefObject<HTMLElement | null>
  wordsRef: React.RefObject<HTMLElement[]>
}

export function Input({ textRef, wordsRef }: InputProps) {
  const text = useText()
  const inputIdx = text.inputs.length - 1
  const currentInput = text.inputs[inputIdx]

  const inputBox = useRef<HTMLInputElement>(null)
  const { focused, setFocus } = useFocus()

  useEffect(() => {
    if (focused) inputBox.current?.focus()
  }, [focused])

  function handleType(val: string) {
    const textBox = textRef.current
    const words = wordsRef.current

    if (!textBox || !words) return

    const word = words[inputIdx]
    const width = textBox.offsetWidth
    const charWidth = word.offsetWidth / word.childElementCount
    const nextWordWidth = word.offsetLeft + charWidth * val.length

    if (nextWordWidth > width && !val.endsWith(' ')) return

    text.type(val)
  }

  function handleBackspace(ev: KeyboardEvent) {
    if (ev.key !== BACKSPACE_KEY || currentInput !== '' || !inputIdx) return

    const textBox = textRef.current
    const words = wordsRef.current

    if (!textBox || !words) return

    const prevWordTop = textBox.scrollTop
    const topLimit = words[inputIdx - 1].offsetTop
    if (prevWordTop > topLimit) return

    if (!ev.ctrlKey) ev.preventDefault()
    text.prevWord()
  }

  return (
    <S.Input
      type="text"
      data-testid="challengeInput"
      autoFocus
      autoComplete="off"
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck="false"
      ref={inputBox}
      value={currentInput}
      onCopy={ev => ev.preventDefault()}
      onPaste={ev => ev.preventDefault()}
      onSelect={ev => (ev.target as HTMLInputElement).setSelectionRange(-1, -1)}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      onChange={ev => handleType(ev.target.value)}
      onKeyDown={ev => handleBackspace(ev.nativeEvent)}
    />
  )
}
