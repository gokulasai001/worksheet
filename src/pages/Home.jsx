import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to Our Application 🚀
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">
          A modern React app built with clean design, smooth navigation,
          and powerful features.
        </p>

        <Link
          to="/login"
          className="inline-block bg-white text-blue-600 px-6 py-3 rounded-xl 
                     font-semibold hover:bg-gray-100 transition"
        >
          Get Started
        </Link>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-3 gap-8">
        
        <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
          <h3 className="text-xl font-semibold text-blue-600 mb-3">
            ⚡ Fast Performance
          </h3>
          <p className="text-gray-600">
            Built using modern React practices for smooth user experience.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
          <h3 className="text-xl font-semibold text-purple-600 mb-3">
            🎨 Clean UI
          </h3>
          <p className="text-gray-600">
            Styled using Tailwind CSS for a modern and responsive design.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
          <h3 className="text-xl font-semibold text-green-600 mb-3">
            🔐 Secure Flow
          </h3>
          <p className="text-gray-600">
            Structured routing and component-based architecture.
          </p>
        </div>

      </div>

      {/* Call to Action */}
      <div className="bg-white py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Ready to explore?
        </h2>
        <p className="text-gray-600 mb-6">
          Learn more about us or start using the application now.
        </p>

        <div className="flex justify-center gap-6">
          <Link
            to="/aboutus"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg 
                       hover:bg-blue-700 transition"
          >
            About Us
          </Link>

          <Link
            to="/login"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg 
                       hover:bg-purple-700 transition"
          >
            Login
          </Link>
        </div>
      </div>

    </div>
  );
}

export default Home;
