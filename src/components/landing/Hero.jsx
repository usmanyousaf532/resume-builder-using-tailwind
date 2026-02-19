import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="text-center py-24 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6">
      <h1 className="text-4xl md:text-6xl font-bold mb-6">
        Build a Professional Resume in Minutes
      </h1>
      <p className="max-w-xl mx-auto mb-8 text-lg">
        Modern templates. Live preview. Instant PDF export.
      </p>
      <Link to="/builder">
        <button className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
          Start Building
        </button>
      </Link>
    </section>
  );
}
