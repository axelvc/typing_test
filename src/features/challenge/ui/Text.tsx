import { ForwardedRef, memo, RefObject, useEffect, useMemo } from 'react'
import * as S from './Challenge.style'
import useText from '../model/useText'
import useFocus from '../model/useFocus'
import useTimer from '../model/useTimer'
import { useShallow } from 'zustand/shallow'

interface TextProps {
  textRef: RefObject<HTMLParagraphElement | null>
  wordsRef: RefObject<HTMLElement[]>
}

export function Text({ textRef, wordsRef }: TextProps) {
  const { focused } = useFocus()
  const text = useText()
  const inputIdx = text.inputs.length - 1

  const { totalTime, timerId } = useTimer(
    useShallow(s => ({
      totalTime: s.totalTime,
      timerId: s.timerId,
    })),
  )

  useEffect(() => textRef.current?.scrollTo(0, 0), [totalTime, timerId])

  useEffect(() => {
    const words = wordsRef.current
    const text = textRef.current

    if (!text || !words?.length || !inputIdx) return

    const word = words[inputIdx]
    if (word.offsetLeft !== 0) return

    const prevWord = word.previousElementSibling as HTMLSpanElement

    if (prevWord.offsetTop - text.scrollTop > 0) {
      text.scrollTop = prevWord.offsetTop
    }
  }, [inputIdx, wordsRef, textRef])

  const setWordRef = useMemo(
    () =>
      text.words.map((_, wi) => (el: HTMLSpanElement | null) => {
        if (el) wordsRef.current[wi] = el
      }),
    [text.words],
  )

  return (
    <S.Text blur={!focused} data-testid="challengeText" ref={textRef}>
      {text.words.map((_, wi) => (
        <Word
          key={wi}
          word={text.words[wi]}
          input={text.inputs[wi]}
          ref={setWordRef[wi]}
          isCurrent={wi === inputIdx}
          isPrev={wi > inputIdx}
          wrongs={text.wrongs[wi]}
        />
      ))}
    </S.Text>
  )
}

interface WordProps {
  input: string
  isCurrent: boolean
  isPrev: boolean
  ref?: ForwardedRef<HTMLSpanElement>
  word: string[]
  wrongs: Record<number, boolean>
}

const Word = memo(({ input, isCurrent, isPrev, ref, word, wrongs }: WordProps) => {
  function getType(char: string, i: number): S.CharType {
    if (isPrev) return

    if (isCurrent) {
      const inputCi = input.length

      if (i > inputCi) return
      if (i === inputCi) return 'current'
    }

    const inputChar = input[i]

    if (!inputChar) return 'missed'
    if (inputChar !== char) return 'incorrect'
    if (wrongs[i]) return 'fixed'

    return 'correct'
  }

  const chars = word.map((char, ci) => ({
    char,
    type: getType(char, ci),
  }))

  if (input) {
    chars.push(
      ...input
        .slice(word.length)
        .split('')
        .map(char => ({ char, type: 'extra' as const })),
    )
  }

  return (
    <span ref={ref}>
      {chars.map(({ char, type }, ci) => (
        <S.Char key={ci} type={type} data-testid="challengeChar">
          {char}
        </S.Char>
      ))}
    </span>
  )
})
