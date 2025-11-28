import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import FuelPage from "./pages/FuelPage";
import RepairPage from "./pages/RepairPage";
import ReminderPage from "./pages/ReminderPage";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: 20, display: "flex", gap: 20 }}>
        <Link to="/">Fuel Logs</Link>
        <Link to="/repairs">Repairs</Link>
        <Link to="/reminders">Reminders</Link>
      </nav>

      <Routes>
        <Route path="/" element={<FuelPage />} />
        <Route path="/repairs" element={<RepairPage />} />
        <Route path="/reminders" element={<ReminderPage />} />
      </Routes>
    </BrowserRouter>
  );
}
