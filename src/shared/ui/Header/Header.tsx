import useTimer from 'features/challenge/model/useTimer'
import useText from 'features/challenge/model/useText'

import useFocus from 'features/challenge/model/useFocus'
import { cn } from 'shared/utils'

const TIMES = [
  [15, '15s'],
  [30, '30s'],
  [60, '1m'],
  [120, '2m'],
] as const

export default function Header() {
  const timePicked = useTimer(s => s.totalTime)
  const resetTimer = useTimer(s => s.reset)
  const resetText = useText(s => s.reset)
  const setFocus = useFocus(s => s.setFocus)

  function handleClick(time: number) {
    resetTimer(time)
    resetText()
    setFocus(true)
  }

  return (
    <header className="absolute top-8 flex gap-2 justify-center">
      {TIMES.map(([time, name]) => {
        const isPicked = timePicked === time
        return (
          <button
            key={time}
            type="button"
            aria-pressed={isPicked}
            onClick={() => handleClick(time)}
            className={cn('button', isPicked && 'text-main')}
          >
            {name}
          </button>
        )
      })}
    </header>
  )
}
