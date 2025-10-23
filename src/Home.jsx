import React, {useState} from 'react'
import {useNavigate, Link} from "react-router-dom"

const Home = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

   
    setIsAuthenticated(true);
    navigate("/UserProfile");
  };


  return (
    <>
      <form onSubmit={handleLogin}>
        <div className="login">
          <input
            id="email-id"
            type="text"
            autoComplete="email"
            placeholder="Email"
            required
          />
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="Password"
            required
          />
          <button type="submit">Login</button>
        </div>
      </form>

      <p>
        New to our website? <Link to="/signup">Sign up</Link>
      </p>
    </>
  );
}

export default Home