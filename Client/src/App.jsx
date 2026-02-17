import React, { use, useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { Toaster } from "react-hot-toast";

import Login from "./pages/Auth/login";
import Signup from "./pages/Auth/signup";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/home/Dashboard";
import InterviewPrep from "./pages/interviewPrep/interviewPrep";

axios.defaults.withCredentials = true;





function cheakLogin() {

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();


  useEffect(() => {
    axios.get("http://localhost:5000/api/auth/authentication", {
      withCredentials: true,
    })
      .then((response) => {
        if (response.data.authenticated) {
          // User is authenticated, you can set the user data in state or context
          console.log("User is authenticated");
          setIsAuthenticated(true);
        } else {
          // User is not authenticated, redirect to login page
          console.log("User is not authenticated, redirecting to login");
          navigate("/landingPage");
        }
      })
      .catch((error) => {
        console.error("Error checking authentication:", error);
        // In case of error, also redirect to login page
        navigate("/landingPage");
      });
  }, []);
}


function App() {

  return (
    <>


      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected routes */}


          <Route
            path="/dashboard"
            element={
              <Dashboard />
            }
          />


          <Route
            path="/interviewprep/:sessionID"
            element={
              <InterviewPrep />
            }
          />
        </Routes>

      </Router>


      <Toaster
        toastOptions={{
          style: {
            fontSize: "15px",
            fontFamily: "sans-serif",
          },
        }}
      />
    </>
  );
}

export default App;
