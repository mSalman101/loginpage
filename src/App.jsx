import React from "react";
import { Routes, Route } from "react-router-dom";
import Signup from "./Signup.jsx";
import UserProfile from "./UserProfile.jsx";
import "./App.css";
import Home from "./Home.jsx";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/userprofile" element={<UserProfile/>}/>
      <Route path="/signup" element={<Signup/>}/>
    </Routes>
  )
}

export default App