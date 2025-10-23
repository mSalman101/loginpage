import React from "react";
import useNavigate from "react-router-dom";
import Signup from "./Signup.jsx";
import UserProfile from "./UserProfile.jsx";
import "./App.css";
import { useState } from "react";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const privateRoute = ({ element }) => {
    return isAuthenticated ? element : <navigate to="/" />;
  };
  return (
    <>
      <form action="/UserProfile" method="post">
        <div className="login">
          <input
            id="email-id"
            type="text"
            autoComplete="email-id"
            placeholder="email-id"
            required
          />
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="password"
            required
          />
          <button>Login</button>
        </div>
      </form>
      new to our website? <a href="/signup">Sign up</a>
    </>
  );
}

export default App;
