import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import HotelDetails from "./pages/HotelDetails";
import CreateBooking from "./pages/CreateBooking";
import MyBookings from "./pages/MyBookings";
import Profile from "./pages/Profile";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./components/ProtectedRoute";
import Wishlist from "./pages/Wishlist";
import About from "./pages/About";
import Careers from "./pages/Careers";
import Affiliate from "./pages/Affiliate";
import Sustainability from "./pages/Sustainability";
import HotelListings from "./pages/HotelListings";
import TourPackages from "./pages/TourPackages";
import AirportTransfers from "./pages/AirportTransfers";
import TravelInsurance from "./pages/TravelInsurance";
function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Signup />} />
        <Route path="/hotel/:id" element={<HotelDetails />} />
        <Route path="/booking/:id" element={<ProtectedRoute><CreateBooking /></ProtectedRoute>} />
        <Route path="/my-bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/about" element={<About />} /> 
        <Route path="/careers" element={<Careers />} />
        <Route path="/affiliate" element={<Affiliate />} />
        <Route path="/sustainability" element={<Sustainability />} />
        <Route
  path="/hotel-listings"
  element={<HotelListings />}
/>

<Route
  path="/tour-packages"
  element={<TourPackages />}
/>

<Route
  path="/airport-transfers"
  element={<AirportTransfers />}
/>

<Route
  path="/travel-insurance"
  element={<TravelInsurance />}
/>     
        <Route
  path="/wishlist"
  element={
    <ProtectedRoute>
      <Wishlist />
    </ProtectedRoute>
  }
/>
      </Routes>

      <Footer />
    </>
  );
}

export default App;