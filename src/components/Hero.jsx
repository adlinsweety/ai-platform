function Hero() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-yellow-400 uppercase tracking-widest mb-4">
          AI Automation Platform
        </p>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Transform Data Into{" "}
          <span className="text-yellow-400">Intelligence</span>
        </h1>

        <p className="mt-6 text-gray-300 text-lg max-w-3xl mx-auto">
          Unlock next-generation automation with AI-powered workflows.
        </p>

        <div className="mt-8 flex gap-4 justify-center">
          <button className="bg-yellow-400 text-black px-6 py-3 rounded-xl">
            Start Free Trial
          </button>

          <button className="border px-6 py-3 rounded-xl">
            Book Demo
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;