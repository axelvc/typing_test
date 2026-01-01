import LockIcon from 'static/icons/LockIcon.svg?react'
import ResetIcon from 'static/icons/ResetIcon.svg?react'
import useTimer from '../model/useTimer'
import useCapsLock from '../hooks/useCapsLock'
import useText from '../model/useText'
import useFocus from '../model/useFocus'
import { cn } from 'shared/utils'

export function Details() {
  const { setFocus } = useFocus()
  const resetText = useText(s => s.reset)
  const resetTimer = useTimer(s => s.reset)
  const capsLock = useCapsLock()

  function handleReset() {
    resetText()
    resetTimer()
    setFocus(true)
  }

  return (
    <>
      <Timeline />
      <div className="grid gap-2 grid-cols-3 text-2xl font-medium">
        <TimeLeft />
        <button type="button" title="reset" onClick={handleReset} className="button justify-self-center aspect-square">
          <ResetIcon className="icon" />
        </button>
        <div
          className={cn(
            'box flex gap-4 items-center justify-self-end border-error! text-error',
            'transition-opacity duration-100',
            capsLock ? 'opacity-100' : 'opacity-0',
          )}
        >
          CAPS LOCK
          <LockIcon className="icon" />
        </div>
      </div>
    </>
  )
}

const Timeline = () => {
  const totalTime = useTimer(s => (s.timerId && s.totalTime) || 0)
  return (
    <div className="w-full h-1 bg-bg-alt rounded">
      <div
        className="h-full bg-main rounded origin-left"
        style={{
          transition: totalTime ? `${totalTime}s linear` : 'none',
          transform: totalTime ? 'scaleX(0)' : 'scaleX(1)',
        }}
      />
    </div>
  )
}

function TimeLeft() {
  const leftTime = useTimer(s => s.leftTime)

  const MINUTE_IN_SECS = 60
  const mins = Math.floor(leftTime / MINUTE_IN_SECS)
  const secs = leftTime % MINUTE_IN_SECS
  const pad = (s: number) => s.toString().padStart(2, '0')

  return (
    <div className="box justify-self-start">
      {pad(mins)}:{pad(secs)}
    </div>
  )
}
