import React, { useState } from 'react';
import './RegisterPage.css';

function RegisterPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    console.log('Register invoked');
  };

  return (
    <div className="container mt-5 register-card p-4 border rounded">
      <h2 className="text-center mb-4">Register</h2>
      <label>First Name</label>
      <input type="text" className="form-control mb-3" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
      <label>Last Name</label>
      <input type="text" className="form-control mb-3" value={lastName} onChange={(e) => setLastName(e.target.value)} />
      <label>Email</label>
      <input type="email" className="form-control mb-3" value={email} onChange={(e) => setEmail(e.target.value)} />
      <label>Password</label>
      <input type="password" className="form-control mb-3" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="btn btn-primary w-100" onClick={handleRegister}>Register</button>
      <p className="mt-4 text-center">Already a member? <a href="/app/login">Login</a></p>
    </div>
  );
}

export default RegisterPage;
