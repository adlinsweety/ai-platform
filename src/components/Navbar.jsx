function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-slate-950 border-b border-slate-700">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">NeuroFlow AI</h1>

        <button className="bg-yellow-400 text-black px-5 py-2 rounded-xl font-semibold">
          Get Started
        </button>
      </nav>
    </header>
  );
}

export default Navbar;