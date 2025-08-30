import { Routes, Route } from 'react-router-dom';
import Login from "./components/Login"
import Signup from "./components/Signup"
import System from './components/System';
import { ToastContainer } from 'react-toastify';


function App() {
  return (
    <>
      { <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/system" element={<System />} />
      </Routes> }
      <ToastContainer />
    </>
  )
}

export default App
