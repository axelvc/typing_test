import { useState, useRef } from 'react'
import { useEvent } from 'react-use'

const CAPS_LOCK_KEY = 'CapsLock'

export default function useCapsLock() {
  const [capsLock, setCapsLock] = useState(false)
  const firstCheck = useRef(true)

  useEvent(
    'keyup',
    _ev => {
      const ev = _ev as KeyboardEvent
      if (ev.key !== CAPS_LOCK_KEY && firstCheck.current) return

      setCapsLock(ev.getModifierState(CAPS_LOCK_KEY))
      firstCheck.current = false
    },
    window,
  )

  return capsLock
}
