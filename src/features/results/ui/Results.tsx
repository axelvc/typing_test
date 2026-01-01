import useText from 'features/challenge/model/useText'
import useTimer from 'features/challenge/model/useTimer'
import { cn } from 'shared/utils'

import ResetIcon from 'static/icons/ResetIcon.svg?react'

export default function Results() {
  const text = useText()
  const timer = useTimer()

  let correct = 0
  let incorrect = 0
  let fixed = 0
  let extra = 0
  let missed = 0

  text.words.slice(0, text.inputs.length).forEach((word, wi) => {
    const input = text.inputs[wi]
    const wl = word.length
    const il = input.length
    const diff = Math.abs(wl - il)

    word.slice(0, il).forEach((char, ci) => {
      if (char !== input[ci]) {
        incorrect += 1
      } else if (text.wrongs[wi][ci]) {
        fixed += 1
      } else {
        correct += 1
      }
    })

    if (il > wl) {
      extra += diff
    }

    if (wi < text.inputs.length - 1) {
      missed += diff
      correct += 1
    }
  })

  const right = correct + fixed
  const total = correct + incorrect + fixed + extra
  const acc = Math.round((right * 100) / total || 0)
  const wpm = Math.round(correct / 5 / (timer.totalTime / 60))

  function handleReset() {
    text.reset()
    timer.reset()
  }

  const stats = [
    { label: 'WPM', value: wpm },
    { label: 'ACC', value: acc },
    { label: 'Correct', value: correct },
    { label: 'Incorrect', value: incorrect },
    { label: 'Fixed', value: fixed },
    { label: 'Extra', value: extra },
    { label: 'Missed', value: missed },
  ] as const

  return (
    <section className="grid gap-8 justify-items-center">
      <div className="grid gap-8 grid-cols-10">
        {stats.map(({ label, value }, i) => (
          <div
            key={label}
            className={cn(
              'flex flex-col justify-center items-center gap-2 p-4 rounded box-border border-4 border-bg-alt',
              i > 1 ? 'col-span-2 text-3xl aspect-square' : 'col-span-5 text-5xl aspect-3/1',
            )}
          >
            <span className="text-fg-alt text-[0.5em] font-medium">{label}</span>
            {value}
          </div>
        ))}
      </div>

      <button type="button" onClick={() => handleReset()} className="button w-17 aspect-square">
        <ResetIcon className="icon" />
      </button>
    </section>
  )
}
