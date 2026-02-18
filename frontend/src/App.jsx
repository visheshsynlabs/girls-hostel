import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AboutUs from '@pages/AboutUs';
import AdminDashboard from '@pages/AdminDashboard';
import FacilitiesAmenities from '@pages/FacilitiesAmenities';
import Home from '@pages/Home';
import RoomsAccommodation from '@pages/RoomsAccommodation';
import RulesSafety from '@pages/RulesSafety';
import Testimonials from '@pages/Testimonials';
import AdminLogin from '@pages/AdminLogin';
import ContactEnquiry from '@pages/ContactEnquiry';
import FoodDining from '@pages/FoodDining';
import Gallery from '@pages/Gallery';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/contactenquiry" element={<ContactEnquiry />} />
        <Route path="/facilitiesamenities" element={<FacilitiesAmenities />} />
        <Route path="/fooddining" element={<FoodDining />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/roomsaccommodation" element={<RoomsAccommodation />} />
        <Route path="/rulessafety" element={<RulesSafety />} />
        <Route path="/testimonials" element={<Testimonials />} />
      </Routes>
    </div>
  );
}

export default App;
