import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)
  let arrayOF=[1,2,4]
  const obj={
    name:"Mannu",
    age:22
  }
  return (
    <>
     <h1 class="text-3xl font-bold underline mb-5">
    Hello world!
    <br />
    <Card username="Information Technology" btnText="Click Me"/>
    <br />
    <Card username="Software Engineering"/>
    </h1>
        
    </>
  )
}

export default App
