import LockIcon from 'static/icons/LockIcon.svg?react'
import ResetIcon from 'static/icons/ResetIcon.svg?react'
import * as S from './Challenge.style'
import useTimer from '../model/useTimer'
import useCapsLock from '../hooks/useCapsLock'
import useText from '../model/useText'
import useFocus from '../model/useFocus'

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
      <S.Details>
        <TimeLeft />
        <S.ResetButton title="reset" onClick={handleReset}>
          <ResetIcon className="icon" />
        </S.ResetButton>
        <S.CapsBox show={capsLock}>
          CAPS LOCK
          <LockIcon className="icon" />
        </S.CapsBox>
      </S.Details>
    </>
  )
}

const Timeline = () => {
  const totalTime = useTimer(s => (s.timerId && s.totalTime) || 0)
  return <S.TimerLine duration={totalTime} />
}

function TimeLeft() {
  const leftTime = useTimer(s => s.leftTime)

  const MINUTE_IN_SECS = 60
  const mins = Math.floor(leftTime / MINUTE_IN_SECS)
  const secs = leftTime % MINUTE_IN_SECS
  const pad = (s: number) => s.toString().padStart(2, '0')

  return (
    <S.DetailBox>
      {pad(mins)}:{pad(secs)}
    </S.DetailBox>
  )
}
