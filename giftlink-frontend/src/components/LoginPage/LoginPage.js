import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { urlConfig } from '../../config';
import { useAppContext } from '../../context/AuthContext';
import './LoginPage.css';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [incorrect, setIncorrect] = useState('');
  const navigate = useNavigate();
  const bearerToken = sessionStorage.getItem('auth-token');
  const { setIsLoggedIn } = useAppContext();

  useEffect(() => {
    if (sessionStorage.getItem('auth-token')) {
      navigate('/app');
    }
  }, [navigate]);

  const handleLogin = async () => {
    try {
      const response = await fetch(`${urlConfig.backendUrl}/api/auth/login`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'Authorization': bearerToken ? `Bearer ${bearerToken}` : '',
        },
        body: JSON.stringify({ email, password }),
      });
      const text = await response.text();
      let json = {};
      try { json = JSON.parse(text); } catch (e) { json = { error: text }; }
      if (response.ok && json.authtoken) {
        sessionStorage.setItem('auth-token', json.authtoken);
        sessionStorage.setItem('name', json.userName);
        sessionStorage.setItem('email', json.userEmail);
        setIsLoggedIn(true);
        navigate('/app');
      } else {
        setPassword('');
        setIncorrect(json.error || 'Login failed');
      }
    } catch (e) {
      console.log('Error fetching details: ' + e.message);
      setIncorrect('Login failed');
    }
  };

  return (
    <div className="container mt-5 login-card p-4 border rounded">
      <h2 className="text-center mb-4">Login</h2>
      <label>Email</label>
      <input type="email" className="form-control mb-3" value={email} onChange={(e) => { setEmail(e.target.value); setIncorrect(''); }} />
      <label>Password</label>
      <input type="password" className="form-control mb-3" value={password} onChange={(e) => { setPassword(e.target.value); setIncorrect(''); }} />
      <div className="text-danger mb-2">{incorrect}</div>
      <button className="btn btn-primary w-100" onClick={handleLogin}>Login</button>
      <p className="mt-4 text-center">New here? <a href="/app/register">Register Here</a></p>
    </div>
  );
}

export default LoginPage;
