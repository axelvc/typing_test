import useTimer from 'features/challenge/model/useTimer'

import Header from 'shared/ui/Header/Header'
import Challenge from 'features/challenge/ui/Challenge'
import Results from 'features/results/ui/Results'

export default function App() {
  const timeEnd = useTimer(s => s.leftTime === 0)

  return (
    <>
      <Header />
      {timeEnd ? <Results /> : <Challenge />}
    </>
  )
}
