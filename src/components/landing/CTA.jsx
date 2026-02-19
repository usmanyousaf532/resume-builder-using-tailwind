import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="text-center py-16 bg-indigo-600 text-white">
      <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
      <Link to="/builder">
        <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
          Build Your Resume Now
        </button>
      </Link>
    </section>
  );
}
