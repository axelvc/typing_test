import { RefObject, useEffect, useRef } from 'react'
import * as S from './Challenge.style'
import useText from '../model/useText'
import useFocus from '../model/useFocus'

interface CaretProps {
  textRef: RefObject<HTMLElement | null>
  wordsRef: RefObject<HTMLElement[]>
}

export function Caret({ textRef, wordsRef }: CaretProps) {
  const { focused } = useFocus()
  const inputs = useText(s => s.inputs)
  const inputIdx = inputs.length - 1
  const currentInput = inputs[inputIdx] ?? ''
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const text = textRef.current
    if (!text) return

    let raf = 0

    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const word = wordsRef.current[inputIdx]
        const caret = ref.current
        if (!word || !caret) return

        const top = word.offsetTop
        const left = word.offsetLeft + currentInput.length * caret.offsetWidth

        const center = text.offsetHeight / 2
        const scrollTop = top - text.scrollTop

        let caretTop = 0
        if (inputIdx === 0) caretTop = top
        else if (scrollTop <= center) caretTop = scrollTop

        caret.style.transform = `translate(${left}px, ${caretTop}px)`
      })
    }

    update()
    text.addEventListener('scroll', update, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      text.removeEventListener('scroll', update)
    }
  }, [textRef, wordsRef, currentInput, inputIdx])

  return <S.Caret ref={ref} show={focused} data-testid="challengeCaret" />
}
