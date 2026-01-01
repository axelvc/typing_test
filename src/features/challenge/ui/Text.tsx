import { ForwardedRef, memo, RefObject, useEffect, useMemo } from 'react'
import useText from '../model/useText'
import useFocus from '../model/useFocus'
import useTimer from '../model/useTimer'
import { useShallow } from 'zustand/shallow'
import { cn } from 'shared/utils'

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
    <p
      ref={textRef}
      data-testid="challengeText"
      className={cn(
        'flex flex-wrap overflow-hidden text-fg-alt select-none transition leading-tight',
        !focused && 'blur-xs opacity-50 delay-1000',
      )}
      style={{ maxHeight: 'calc(1lh * 3 + 1ex * 2)', gap: '1ex 1ch' }}
    >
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
    </p>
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

const charClasses = {
  current: 'text-fg transition-colors duration-50 delay-50 ease-out',
  correct: 'text-main',
  incorrect: 'text-error',
  fixed: 'text-fixed',
  extra: 'text-error opacity-50 line-through',
  missed: 'underline decoration-error underline-offset-[35%]',
} as const

export type CharType = keyof typeof charClasses

const Word = memo(({ input, isCurrent, isPrev, ref, word, wrongs }: WordProps) => {
  function getType(char: string, i: number): CharType | undefined {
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
        <span key={ci} data-testid="challengeChar" className={cn('whitespace-pre-wrap', type && charClasses[type])}>
          {char}
        </span>
      ))}
    </span>
  )
})
