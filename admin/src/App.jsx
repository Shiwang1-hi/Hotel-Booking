import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MyListings from "./pages/MyListings";
import EditListing from "./pages/EditListing";
import Profile from "./pages/Profile";
import AddListing from "./pages/AddListing";
import HotelDetails from "./pages/HotelDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/my-hotels" element={<ProtectedRoute><MyListings /></ProtectedRoute>} />
        <Route path="/add" element={<ProtectedRoute><AddListing /></ProtectedRoute>} />
        <Route path="/hotel/:id" element={<ProtectedRoute><HotelDetails /></ProtectedRoute>} />
        <Route path="/edit/:id" element={<ProtectedRoute><EditListing /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      </Routes>
    </>
  );
}

export default App;