import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
    const[title,setTitle] = useState("DefaultValue")

    useEffect(() => {
        fetch("http://localhost:8080/home").then(res=>res.text())
        .then(text=>setTitle(text))
        .catch(error => console.log("Error Occurred",error))
     },[])

    return (
    <>
      <h1>Hello {title}</h1>
    </>
  )
}

export default App
