import React from 'react';
import { BrowserRouter, Routes, Route, Form } from 'react-router-dom';
import Home from './components/Home';
import Menu from './components/Menu'
import Login from './components/Login';
import Register from './components/Register';
import Profile from './components/Profile'
import History from './components/History'
import HistoryDrinks from './components/HistoryDrinks';


function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home></Home>}/>
          <Route path="/menu" element={<Menu></Menu>}/>
          <Route path="/history" element={<History></History>}/>
          <Route path="/login" element={<Login></Login>}/>
          <Route path="/register" element={<Register></Register>}/>
          <Route path='/profile' element={<Profile></Profile>}></Route>
          <Route path="/history/drinks" element={<HistoryDrinks />} />
        </Routes>
      </BrowserRouter>
  );
}

export default App;