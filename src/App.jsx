import React from 'react'
// import "./App.css"
import Home from './components/Home'
import Accordian from './components'
import {BrowserRouter, Routes, Route,Link} from 'react-router-dom'

function App() {
  return (
   <BrowserRouter>
   <nav>
    <Link to="/">Home</Link>
    <br />
    <Link to="/accordian">Accordian</Link>
   </nav>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/accordian' element={<Accordian/>}/>


    </Routes>
   </BrowserRouter>
  )
}

export default App