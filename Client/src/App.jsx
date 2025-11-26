import Sidebar from './components/Sidebar/Sidebar'
import Container from './components/Container/Container'
import Main from "./components/Main/main"
import { Routes, Route } from 'react-router-dom'
import Chat from './components/Chat/Chat'
import NewPage from './components/NewPage/NewPage'
import Button from './components/Button/button'

function App() {

  return (
    <>
      <div className="flex h-screen w-screen overflow-hidden">
        {/* LEFT SIDEBAR */}
        <Sidebar />
        {/* RIGHT MAIN CONTENT AREA */}
        <div className="flex h-full overflow-auto bg-gray-50 w-full">
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/analysis" element={<Container />} />
            <Route path="/chat" element={<Chat />} />
            <Route path='/newPage' element={<NewPage />} />
            <Route path='/button' element={<Button />} />
          </Routes>
        </div>
      </div>
    </>

  )
}

export default App
