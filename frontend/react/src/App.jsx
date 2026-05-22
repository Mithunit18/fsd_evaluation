import React from 'react'
import {Route, Routes} from "react-router-dom";
import Login from './login';
import HomePage from './homePage';
import { Toaster } from 'react-hot-toast';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Login />}/>
        <Route path='/home' element={<HomePage/>} />
      </Routes>
      <Toaster />
    </div>
  )
}

export default App