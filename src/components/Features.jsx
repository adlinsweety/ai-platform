function Features() {
  const features = [
    "AI Automation",
    "Analytics",
    "Predictions",
    "Security",
  ];

  return (
    <section className="py-20 px-6">
      <h2 className="text-4xl text-center mb-10">Features</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {features.map((item, i) => (
          <div
            key={i}
            className="bg-slate-800 border border-slate-700 rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold mb-4">{item}</h3>
            <p className="text-gray-300">
              Premium AI-powered enterprise tools.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;