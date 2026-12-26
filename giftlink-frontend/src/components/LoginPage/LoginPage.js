import React, { useState } from 'react';
import './LoginPage.css';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    console.log('Login invoked');
  };

  return (
    <div className="container mt-5 login-card p-4 border rounded">
      <h2 className="text-center mb-4">Login</h2>
      <label>Email</label>
      <input type="email" className="form-control mb-3" value={email} onChange={(e) => setEmail(e.target.value)} />
      <label>Password</label>
      <input type="password" className="form-control mb-3" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="btn btn-primary w-100" onClick={handleLogin}>Login</button>
      <p className="mt-4 text-center">New here? <a href="/app/register">Register Here</a></p>
    </div>
  );
}

export default LoginPage;
