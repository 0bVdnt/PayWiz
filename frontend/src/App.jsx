import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { Signup } from './pages/Signup';
import { Signin } from './pages/Signin';
import { Dashboard } from './pages/Dashboard';
import { Transfer } from './pages/Transfer';

function App() {
  const token = localStorage.getItem("token");

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={token ? <Navigate to="/dashboard" /> : <Navigate to="/signin" />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/signin' element={<Signin />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/transfer' element={<Transfer />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
