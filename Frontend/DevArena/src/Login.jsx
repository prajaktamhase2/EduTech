function Login() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">

      {/* Left Section */}
      <div className="hidden md:block md:w-1/2 relative">
        <img
          src="/images/classroom.webp"
          alt="Classroom"
          className="w-full h-screen object-cover"
        />

        <div className="absolute inset-0 bg-black/70 flex flex-col justify-center px-8 lg:px-16 text-white">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            Welcome to Code Arena
          </h1>

          <p className="text-lg max-w-lg leading-relaxed">
            Master Java, Spring Boot, DSA, SQL and Full Stack Development
            through immersive coding experiences.
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-white px-4 py-8">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl border border-gray-200">

          {/* Logo */}
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold text-black">
              Code<span className="text-lime-500">Arena</span>
            </h1>

            <p className="text-gray-500 mt-2">
              Learn • Code • Grow
            </p>
          </div>

          
      

          {/* Heading */}
          <h2 className="text-2xl font-bold text-black mb-2">
            Login
          </h2>

          <p className="text-gray-500 mb-6">
            Continue your coding journey.
          </p>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-black font-medium mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="student@codearena.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-lime-500"
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block text-black font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="••••••••"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-lime-500"
            />
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end mb-6">
            <a
              href="#"
              className="text-sm text-lime-600 hover:text-lime-700"
            >
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button className="w-full bg-lime-500 hover:bg-lime-600 text-white py-3 rounded-lg font-semibold transition duration-300">
            Login
          </button>

          {/* Footer */}
          <p className="text-center text-gray-400 text-sm mt-2">
        Made with <span className="text-lg">❤️</span> by CodeArena Team
        </p>

        </div>
      </div>

    </div>
  );
}

export default Login;