function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#3b0764] via-[#581c87] to-[#7e22ce] relative overflow-hidden px-6">

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-pink-500 opacity-20 blur-[140px] rounded-full top-[-100px] left-[-100px]"></div>

      <div className="absolute w-[500px] h-[500px] bg-violet-400 opacity-20 blur-[140px] rounded-full bottom-[-100px] right-[-100px]"></div>

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-lg">

        <div className="backdrop-blur-3xl bg-white/15 border border-white/20 rounded-[40px] shadow-[0_0_60px_rgba(0,0,0,0.4)] p-12">

          {/* Logo */}
          <div className="flex justify-center mb-8">

            <div className="w-24 h-24 rounded-[30px] bg-gradient-to-r from-pink-500 via-purple-500 to-violet-500 flex items-center justify-center text-5xl shadow-2xl">

              📚

            </div>

          </div>

          {/* Heading */}
          <h1 className="text-6xl font-extrabold text-center text-white tracking-wide mb-4">

            Smart Library

          </h1>

          <p className="text-center text-purple-100 text-lg mb-12 font-semibold">

            AI Powered Digital Catalogue Management

          </p>

          {/* Email */}
          <div className="mb-8">

            <label className="block text-white text-lg font-bold mb-3">

              Email Address

            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-5 rounded-3xl bg-white/20 border-2 border-purple-300 text-white placeholder-purple-100 text-lg font-bold outline-none focus:ring-4 focus:ring-pink-400 transition"
            />

          </div>

          {/* Password */}
          <div className="mb-8">

            <label className="block text-white text-lg font-bold mb-3">

              Password

            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full p-5 rounded-3xl bg-white/20 border-2 border-purple-300 text-white placeholder-purple-100 text-lg font-bold outline-none focus:ring-4 focus:ring-violet-400 transition"
            />

          </div>

          {/* Options */}
          <div className="flex justify-between items-center text-white font-semibold mb-10 text-md">

            <label className="flex items-center gap-3">

              <input type="checkbox" className="w-5 h-5" />

              Remember Me

            </label>

            <span className="hover:text-pink-300 cursor-pointer transition">

              Forgot Password?

            </span>

          </div>

          {/* Button */}
          <button className="w-full py-5 rounded-3xl bg-gradient-to-r from-pink-500 via-purple-500 to-violet-500 text-white text-2xl font-extrabold hover:scale-[1.03] transition duration-300 shadow-[0_0_40px_rgba(192,132,252,0.8)]">

            Login To Dashboard

          </button>

          {/* Footer */}
          <div className="flex justify-between mt-10 text-sm text-purple-100 font-semibold">

            <span>Secure Access</span>

            <span>Version 1.0</span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;