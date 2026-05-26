import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
 
// Página pública principal
import Home from "./pages/Home";
 
// Panel administrativo
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
 
function App() {
  return (
    <Router>
      <Routes>
        {/* ── Página pública ── */}
        <Route path="/" element={<Home />} />
 
        {/* ── Panel administrativo ── */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}
 
export default App;
 