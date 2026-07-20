import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";

import ScrollToTop from "./components/ScrollToTop.jsx";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Courses from "./pages/Courses.jsx";
import AIFeatures from "./pages/AIFeatures.jsx";
import Pricing from "./pages/Pricing.jsx";
import Contact from "./pages/Contact.jsx";
import About from "./pages/About.jsx";
import DemoVideos from "./pages/DemoVideos.jsx";

import JEE from "./pages/courses/JEE.jsx";
import NEET from "./pages/courses/NEET.jsx";
import Boards from "./pages/courses/Boards.jsx";
import EnglishSpeaking from "./pages/courses/EnglishSpeaking.jsx";

export default function App() {
  return (
    <>
      <ScrollToTop />

      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/jee" element={<JEE />} />
          <Route path="/courses/neet" element={<NEET />} />
          <Route path="/courses/boards" element={<Boards />} />
          <Route
            path="/courses/english-speaking"
            element={<EnglishSpeaking />}
          />

          <Route path="/ai-features" element={<AIFeatures />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/demo" element={<DemoVideos />} />
        </Routes>
      </AuthProvider>
    </>
  );
}
