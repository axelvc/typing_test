import { useRef } from 'react'
import { useEvent } from 'react-use'

import * as S from './Challenge.style'
import useFocus from '../model/useFocus'
import { Caret } from './Caret'
import { Details } from './Details'
import { Text } from './Text'
import { Input } from './Input'

export default function Challenge() {
  const { focused, setFocus } = useFocus()
  const textBox = useRef<HTMLParagraphElement>(null)
  const wordBoxes = useRef<HTMLSpanElement[]>([])

  useEvent('keydown', (ev: KeyboardEvent) => {
    if (focused) return

    const isSpecial = ev.ctrlKey || ev.metaKey || ev.altKey || ev.key.length > 1
    if (isSpecial) return

    ev.preventDefault()
    setFocus(true)
  })

  useEvent('focus', () => setFocus(true), window)

  return (
    <S.Container>
      <S.TextBox onClick={() => setFocus(true)}>
        <Input textRef={textBox} wordsRef={wordBoxes} />
        <Caret textRef={textBox} wordsRef={wordBoxes} />
        <Text textRef={textBox} wordsRef={wordBoxes} />
        <S.Instructions show={!focused} data-testid="challengeInstructions">
          Click here or type any key to focus the text
        </S.Instructions>
      </S.TextBox>
      <Details />
    </S.Container>
  )
}
