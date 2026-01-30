function Aboutus() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      
      {/* Header Section */}
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          About Us
        </h1>
        <p className="text-gray-600 text-lg">
          We build simple, beautiful, and user-friendly web applications.
        </p>
      </div>

      {/* Content Card */}
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <p className="text-gray-700 leading-relaxed mb-6">
          Our goal is to create applications that are easy to use, visually
          appealing, and built with modern technologies like React and Tailwind
          CSS. We focus on clean design, performance, and a smooth user
          experience.
        </p>

        <p className="text-gray-700 leading-relaxed mb-6">
          This project demonstrates how routing, reusable components, and
          responsive layouts work together to create a real-world React
          application.
        </p>

        {/* Feature List */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="bg-blue-50 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold text-blue-600 mb-2">
              🚀 Fast
            </h3>
            <p className="text-gray-600">
              Optimized for speed and performance.
            </p>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold text-purple-600 mb-2">
              🎨 Modern
            </h3>
            <p className="text-gray-600">
              Clean UI using Tailwind CSS.
            </p>
          </div>

          <div className="bg-green-50 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold text-green-600 mb-2">
              🔒 Secure
            </h3>
            <p className="text-gray-600">
              Built with best practices in mind.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Aboutus;
