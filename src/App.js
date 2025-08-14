import logo from './logo.svg';
import './App.css';

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import { Provider } from 'react-redux';
import store from './store'

import Header from "./components/header/header"
import Main from './components/main/main';


function App() {
  return (
    <Provider store={store}>
    <div >
      <Router>
         <Header/>

        <Routes>
          <Route path='/' element={<Main/>}/>
        </Routes>

      </Router>
  
    </div>
        </Provider>
  );
}

export default App;
