import { useState } from 'react'
import Sidebar from './components/Sidebar/Sidebar'
import Container from './components/Container/Container'
import Main from "./components/Main/main"
import { Route, Router, Routes } from 'react-router-dom'
function App() {
  const [count, setCount] = useState(0)

  return (
    <><Sidebar/>
      <Routes>
        
        <Route path="/" element={<Main/>} />
        <Route path="/analysis" element={<Container/>} />
      </Routes>
    
    </>
  )
}

export default App
