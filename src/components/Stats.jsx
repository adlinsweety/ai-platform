function Stats() {
  const stats = [
    { value: "12ms", label: "Average latency" },
    { value: "10x", label: "Processing speed" },
    { value: "99%", label: "Infrastructure uptime" },
  ];

  return (
    <section className="py-20 px-6">
      <h2 className="text-4xl text-center mb-12">Performance Metrics</h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-[#114C5A]/50 p-8 rounded-2xl shadow-xl"
          >
            <h3 className="text-5xl font-bold text-[#FFC801]">{stat.value}</h3>
            <p className="text-[#D9E8E2] mt-4">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;