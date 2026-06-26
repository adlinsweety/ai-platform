import { useState } from "react";

function Pricing() {
  const [currency, setCurrency] = useState("USD");
  const [billing, setBilling] = useState("Monthly");

  const plans = {
    Starter: 20,
    Pro: 50,
    Enterprise: 100,
  };

  const rates = {
    USD: 1,
    INR: 83,
    EUR: 0.92,
  };

  const calculatePrice = (price) => {
    let final = price * rates[currency];
    if (billing === "Annual") final = final * 12 * 0.8;
    return Math.round(final);
  };

  return (
    <section className="py-20 px-6">
      <h2 className="text-4xl text-center mb-10">Pricing</h2>

      <div className="flex justify-center gap-4 mb-10">
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="bg-slate-800 px-4 py-3 rounded-xl"
        >
          <option>USD</option>
          <option>INR</option>
          <option>EUR</option>
        </select>

        <button
          className="bg-yellow-400 text-black px-6 py-3 rounded-xl"
          onClick={() =>
            setBilling(billing === "Monthly" ? "Annual" : "Monthly")
          }
        >
          {billing}
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {Object.entries(plans).map(([name, price]) => (
          <div
            key={name}
            className={`p-8 rounded-2xl ${
              name === "Pro"
                ? "bg-yellow-400 text-black"
                : "bg-slate-800"
            }`}
          >
            <h3 className="text-2xl font-bold">{name}</h3>

            <p className="text-5xl font-bold mt-6">
              {currency === "USD" && "$"}
              {currency === "INR" && "₹"}
              {currency === "EUR" && "€"}
              {calculatePrice(price)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Pricing;