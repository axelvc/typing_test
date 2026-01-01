import { create } from 'zustand'

const STORAGE_KEY = 'typing-time'
const INITIAL_TIME = 60

interface State {
  timerId: number
  totalTime: number
  leftTime: number
  start(): void
  reset(time?: number): void
}

function getLocalTime(): number {
  const saved = localStorage.getItem(STORAGE_KEY)

  return saved !== null ? Number(saved) : INITIAL_TIME
}

function setLocalTime(time: number) {
  localStorage.setItem(STORAGE_KEY, time.toString())
}

export default create<State>((set, get) => ({
  timerId: 0,
  leftTime: getLocalTime(),
  totalTime: getLocalTime(),
  start: () => {
    if (get().timerId !== 0) return

    const id = window.setInterval(() => {
      const { leftTime } = get()

      if (leftTime <= 1) {
        clearInterval(id)
        set({ timerId: 0, leftTime: 0 })
        return
      }

      set({ leftTime: leftTime - 1 })
    }, 1000)

    set({ timerId: id })
  },
  reset: time => {
    const { timerId, totalTime: currentTotalTime } = get()

    clearInterval(timerId)
    if (time) setLocalTime(time)

    const totalTime = time || currentTotalTime
    set({ timerId: 0, leftTime: totalTime, totalTime })
  },
}))
