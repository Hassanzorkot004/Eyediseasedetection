import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Pages/Navbar.jsx"; // Assure-toi du chemin du dossier
import Home from "./Pages/Home.jsx";
import Predict from "./Pages/Predict.jsx";
import History from "./Pages/History.jsx";
import Info from "./Pages/Info.jsx";
import NotFound from "./Pages/NotFound.jsx";
import { AnimatePresence } from "framer-motion";

function App() {
  return (
    <Router>
      <div className="bg-[#020617] min-h-screen selection:bg-blue-500/30">
        <Navbar />
        
        {/* Le padding-top (pt-24) évite que la Navbar fixe ne cache le contenu */}
        <main className="pt-24">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/predict" element={<Predict />} />
              <Route path="/history" element={<History />} />
              <Route path="/info" element={<Info />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </main>

        {/* Optionnel : Un petit footer discret */}
        <footer className="py-8 text-center text-slate-600 text-xs border-t border-white/5">
          &copy; 2026 OcularAI Lab • Développé pour la recherche médicale
        </footer>
      </div>
    </Router>
  );
}

export default App;