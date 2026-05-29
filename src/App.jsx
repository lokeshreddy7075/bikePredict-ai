import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";

import Dashboard from "./pages/Dashboard.jsx";

import Predict from "./pages/Predict.jsx";

import History from "./pages/History.jsx";

import Login from "./pages/Login.jsx";

import Register from "./pages/Register.jsx";

import Profile from "./pages/Profile.jsx";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* Home Page */}

        <Route
          path="/"
          element={<Home />}
        />

        {/* Dashboard Page */}

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* Predict Page */}

        <Route
          path="/predict"
          element={<Predict />}
        />

        {/* History Page */}

        <Route
          path="/history"
          element={<History />}
        />

        {/* Login Page */}

        <Route
          path="/login"
          element={<Login />}
        />

        {/* Register Page */}

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Profile Page */}

        <Route
          path="/profile"
          element={<Profile />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;