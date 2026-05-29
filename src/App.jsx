import { Routes, Route } from 'react-router-dom';

import Header from './components/Header/Header';
import Cartelera from './pages/Cartelera/Cartelera';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import WhatsappButton from './components/WhatsappButton/WhatsappButton';

import './App.css';

function App() {
  return (
    <div className="app">
      <Header />

      <Routes>
        <Route path="/" element={<Cartelera />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      <WhatsappButton />
    </div>
  );
}

export default App;