import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login";
import Register from "./pages/Register.jsx";
import Events from "./pages/Events";
import MyEvents from "./pages/MyEvents";
import NgoDashboard from "./pages/NgoDashboard";
import CreateEvent from "./pages/CreateEvent";
import NgoEvents from "./pages/NgoEvents";
import EditEvent from "./pages/EditEvent";
import Profile from "./pages/Profile";
import EventDetails from "./pages/EventDetails";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminNGOs from "./pages/AdminNGOs";
import AdminEvents from "./pages/AdminEvents";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/events" element={<Events />} />
        <Route path="/my-events" element={<MyEvents />} />
        <Route path="/create-event" element={<CreateEvent />} />
        <Route path="/edit-event/:id" element={<EditEvent />} />
        <Route path="/ngo" element={<NgoDashboard />} />
        <Route path="/ngo/create" element={<CreateEvent />} />
        <Route path="/ngo/events" element={<NgoEvents />} />
        <Route path="/ngo/edit/:id" element={<EditEvent />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/events/:id" element={<EventDetails />} />

        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/volunteers" element={<AdminUsers />} />
        <Route path="/admin/ngos" element={<AdminNGOs />} />
        <Route path="/admin/events" element={<AdminEvents />} />
        <Route path="/admin/edit/:id" element={<EditEvent />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
