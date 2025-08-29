import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
const [color, setColor] = useState("olive");
  return (

<div className="w-full h-screen duration-200"
style={{backgroundColor:color}}>
  <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
<div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-2 py-3 rounded-xl ">
  <button 
  onClick={() => setColor  ("red")}
  className="outline-none px-4 px-4 py-1 rounded-full shadow-large text-white  " style={{backgroundColor:"red"}}>
  red
</button>
  <button 
  onClick={() => setColor ("green")}
  className="outline-none px-4 px-4 py-1 rounded-full shadow-large text-white  " style={{backgroundColor:"green"}}>
  Green
</button>
<button
onClick={() => setColor  ("blue")}
className="outline-none px-4 px-4 py-1 rounded-full shadow-large text-white  " style={{backgroundColor:"blue"}}>
  blue
</button>
<button 
onClick={() => setColor  ("orange")}
className="outline-none px-4 px-4 py-1 rounded-full shadow-large text-white  " style={{backgroundColor:"orange"}}>
    orange
</button>
<button
onClick={() => setColor ("violet")}
className="outline-none px-4 px-4 py-1 rounded-full shadow-large text-white  " style={{backgroundColor:"violet"}}>
  violet
</button>
<button 
onClick={() => setColor ("black")}
className="outline-none px-4 px-4 py-1 rounded-full shadow-large text-white  " style={{backgroundColor:"black"}}>
  Black
</button>


</div>
  </div>
</div> 
  )
}

export default App
