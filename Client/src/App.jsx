import React from 'react'
import Login from './page/Login'
import Register from './page/Register'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
            <Route path='/' element={<Register />} />
          <Route path='/login' element={<Login />} />
          {/* <Route path='/*' element={<Home />} /> */}
        
        </Routes>
      </BrowserRouter>
     
    </div>
  )
}

export default App