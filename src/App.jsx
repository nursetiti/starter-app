import './App.css'
import {Routes, Route} from 'react-router'
import Tasks from './components/Tasks'
import Settings from './components/Settings'
import Navbar from './components/Navbar'


function App() {

  return (
    <>
    <Navbar/>
    <Routes>
        <Route path='/' element={<Tasks/>}></Route>
        <Route path='settings' element={<Settings/>}></Route>
      </Routes>
    
    </>
  )
}

export default App
