import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/amaiadmin" element={<AdminLogin />} />
        <Route path="/amaiadmin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
