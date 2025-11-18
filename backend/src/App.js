import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Galaxy from "./pages/Galaxy";
import DSPLinks from "./pages/DSPLinks";
import PlayCanvasView from "./pages/PlayCanvasView";
import Store from "./pages/Store";
import Cashout from "./pages/Cashout";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="p-4 bg-black text-white flex gap-4">
        <Link to="/">Dashboard</Link>
        <Link to="/galaxy">Galaxies</Link>
        <Link to="/dsp">DSP</Link>
        <Link to="/play">3D</Link>
        <Link to="/store">Store</Link>
        <Link to="/cashout">Cashout</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/galaxy" element={<Galaxy />} />
        <Route path="/dsp" element={<DSPLinks />} />
        <Route path="/play" element={<PlayCanvasView />} />
        <Route path="/store" element={<Store />} />
        <Route path="/cashout" element={<Cashout />} />
      </Routes>
    </BrowserRouter>
  );
}
