import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './index.css'
// import FetchApi from './components/FetchApi(3)'
import Pokemon from './Pokemon'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <FetchApi/> */}
      <Pokemon/>
    </>
  )
}

export default App
