import './App.css'
import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const plusOne = (prev: number) => prev + 1 //({return prev + 1})

  return (
    <div>
      <h1>카운터 {count}</h1>
      <button onClick = { () => {
        setCount(plusOne)
        setCount((prev: number) => prev + 1)
        setCount((prev: number) => prev + 1)
        setCount((prev: number) => prev + 1)
        setCount((prev: number) => prev + 1)
        setCount((prev: number) => prev + 1)
      }}>증가</button>
    </div>
  )
}

export default App