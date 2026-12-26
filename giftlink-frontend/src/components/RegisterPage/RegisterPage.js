import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { urlConfig } from '../../config';
import { useAppContext } from '../../context/AuthContext';
import './RegisterPage.css';

function RegisterPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showerr, setShowerr] = useState('');
  const navigate = useNavigate();
  const { setIsLoggedIn } = useAppContext();

  const handleRegister = async () => {
    try {
      const response = await fetch(`${urlConfig.backendUrl}/api/auth/register`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, email, password }),
      });
      const text = await response.text();
      let json = {};
      try { json = JSON.parse(text); } catch (e) { json = { error: text }; }
      if (response.ok && json.authtoken) {
        sessionStorage.setItem('auth-token', json.authtoken);
        sessionStorage.setItem('name', firstName);
        sessionStorage.setItem('email', json.email);
        setIsLoggedIn(true);
        navigate('/app');
      } else {
        setShowerr(json.error || 'Registration failed');
      }
    } catch (e) {
      console.log('Error fetching details: ' + e.message);
      setShowerr('Registration failed');
    }
  };

  return (
    <div className="container mt-5 register-card p-4 border rounded">
      <h2 className="text-center mb-4">Register</h2>
      <label>First Name</label>
      <input type="text" className="form-control mb-3" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
      <label>Last Name</label>
      <input type="text" className="form-control mb-3" value={lastName} onChange={(e) => setLastName(e.target.value)} />
      <label>Email</label>
      <input type="email" className="form-control mb-3" value={email} onChange={(e) => { setEmail(e.target.value); setShowerr(''); }} />
      <div className="text-danger mb-2">{showerr}</div>
      <label>Password</label>
      <input type="password" className="form-control mb-3" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="btn btn-primary w-100" onClick={handleRegister}>Register</button>
      <p className="mt-4 text-center">Already a member? <a href="/app/login">Login</a></p>
    </div>
  );
}

export default RegisterPage;
