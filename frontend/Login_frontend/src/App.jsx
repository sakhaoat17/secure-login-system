import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/navBar'
import SecureLogin from './pages/secureLogin'
import InSecureLogin from './pages/insecureLogin';
import Register from './pages/register';

function App() {
  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={
            <h2 style={{ padding: "20px", textAlign: "center" }}>
              Welcome to Secure Login Demo
            </h2>
          } />
          <Route path="/secure" element={<SecureLogin />} />
          <Route path="/register" element={<Register />} />
          <Route path="/insecure" element={<InSecureLogin/>}/>
        </Routes>
      </div>
    </Router>
  );
}

export default App
