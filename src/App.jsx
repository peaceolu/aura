import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Collection, { HairstyleDetails } from "./pages/Collection";
import { Studio, Services, Contact } from "./pages/Info";
import Admin from "./pages/Admin";
import Booking from "./pages/Booking";

// Change this passcode. Frontend-only: it keeps casual visitors out, it is NOT real security.
const ADMIN_PASS = "aura2026";

function Top() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function AdminGate() {
  const [ok, setOk] = useState(() => {
    try { return sessionStorage.getItem("aura_admin") === "1"; } catch { return false; }
  });
  const [pw, setPw] = useState("");
  const [bad, setBad] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (pw === ADMIN_PASS) {
      try { sessionStorage.setItem("aura_admin", "1"); } catch {}
      setOk(true);
    } else setBad(true);
  };

  if (ok) return <Admin />;

  return (
    <div className="pt-40 max-w-sm mx-auto px-6 text-center">
      <h1 className="font-serif text-5xl">Stylist Access</h1>
      <form onSubmit={submit} className="mt-8 grid gap-4">
        <input
          type="password"
          className="inp"
          placeholder="Passcode"
          value={pw}
          onChange={(e) => { setPw(e.target.value); setBad(false); }}
        />
        {bad && <p className="text-red-700 text-xs">Incorrect passcode.</p>}
        <button className="btn btn-dark">Enter</button>
      </form>
    </div>
  );
}

function Pages() {
  const l = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={l.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
      >
        <Routes location={l}>
          <Route path="/" element={<Home />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/services" element={<Services />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/collection/:id" element={<HairstyleDetails />} />
          <Route path="/book" element={<Booking />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<AdminGate />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

export default () => (
  <BrowserRouter>
    <Top />
    <Navbar />
    <Pages />
    <Footer />
  </BrowserRouter>
);