import { useState } from 'react'
import Movies from './Movies'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Movies/>
    </>
  )
}

export default App
