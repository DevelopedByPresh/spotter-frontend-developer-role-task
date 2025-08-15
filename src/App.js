import React, { useEffect, useState } from 'react'


import './App.css';

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import { Provider } from 'react-redux';
import store from './store'

import Header from "./components/header/header"
import Main from './components/main/main';




function App() {

  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);







  return (
    <Provider store={store}>

      <Router>
        <Header theme={theme} setTheme={setTheme} />
        <Routes>
          <Route path='/' element={<Main />} />
        </Routes>



      </Router>


    </Provider>
  );
}

export default App;
