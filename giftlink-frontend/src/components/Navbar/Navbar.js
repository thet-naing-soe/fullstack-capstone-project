import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AuthContext';

export default function Navbar() {
  const { isLoggedIn, setIsLoggedIn, userName, setUserName } = useAppContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (sessionStorage.getItem('auth-token')) {
      setIsLoggedIn(true);
      setUserName(sessionStorage.getItem('name') || '');
    }
  }, [isLoggedIn, setIsLoggedIn, setUserName]);

  const handleLogout = () => {
    sessionStorage.removeItem('auth-token');
    sessionStorage.removeItem('name');
    sessionStorage.removeItem('email');
    setIsLoggedIn(false);
    navigate('/app');
  };

  return (
    <nav className="navbar navbar-light bg-light justify-content-start">
      <a className="navbar-brand" href="/">GiftLink</a>
      <ul className="navbar-nav flex-row flex-wrap gap-3 mb-0">
        <li className="nav-item"><a className="nav-link" href="/home.html">Home</a></li>
        <li className="nav-item"><Link className="nav-link" to="/app">Gifts</Link></li>
        <li className="nav-item"><Link className="nav-link" to="/app/search">Search</Link></li>
        {isLoggedIn ? (
          <>
            <li className="nav-item"><Link className="nav-link" to="/app/profile">{userName}</Link></li>
            <li className="nav-item"><button className="btn btn-link nav-link" onClick={handleLogout}>Logout</button></li>
          </>
        ) : (
          <>
            <li className="nav-item"><Link className="nav-link" to="/app/login">Login</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/app/register">Register</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}
