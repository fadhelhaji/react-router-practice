import React from 'react'
import Home from './components/Home'
import Books from './components/Books'
import { Link, Route, Routes } from 'react-router-dom'

function App() {
  return (
    <>
      <header>
        <ul>
          <li><Link to='/' >Home</Link></li>
          <li><Link to='/Books' >Books</Link></li>
        </ul>
      </header>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Books' element={<Books />} />
      </Routes>
    </>
  )
}

export default App