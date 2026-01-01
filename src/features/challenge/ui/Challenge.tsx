import { useRef } from 'react'
import { useEvent } from 'react-use'

import useFocus from '../model/useFocus'
import { Caret } from './Caret'
import { Details } from './Details'
import { Text } from './Text'
import { Input } from './Input'
import { cn } from 'shared/utils'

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
    <section className="grid gap-8">
      <div className="relative text-[48px]" onClick={() => setFocus(true)}>
        <Input textRef={textBox} wordsRef={wordBoxes} />
        <Caret textRef={textBox} wordsRef={wordBoxes} />
        <Text textRef={textBox} wordsRef={wordBoxes} />
        <p
          data-testid="challengeInstructions"
          className={cn(
            'absolute inset-0 grid place-items-center font-medium text-xl transition-opacity',
            focused ? 'opacity-0' : 'opacity-100 delay-1000',
          )}
        >
          Click here or type any key to focus the text
        </p>
      </div>
      <Details />
    </section>
  )
}
