import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />

      <footer className="text-center py-8 border-t border-slate-700 text-gray-300">
        © 2026 NeuroFlow AI
      </footer>
    </div>
  );
}

export default App;