import { create } from 'zustand'

interface State {
  focused: boolean
  setFocus(value: boolean): void
}

const useFocus = create<State>(set => ({
  focused: true,
  setFocus: value => set({ focused: value }),
}))

export default useFocus
