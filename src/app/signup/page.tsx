// src/app/signup/page.tsx
export default function SignUp() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {/* Mobile Container - Simulates Phone on Desktop */}
      <div className="w-full max-w-sm bg-[#2d2852] relative overflow-hidden rounded-3xl shadow-2xl" style={{ height: '800px' }}>
        {/* Background Decorative Elements */}
        <div className="absolute inset-0">
          {/* Top right logo - No background */}
          <div className="absolute top-8 right-8">
            <img 
              src="AIMY_logo.svg" 
              alt="AIMY Logo" 
              className="w-20 h-20 object-contain"
            />
          </div>
          
          {/* Bottom decorative dots pattern */}
          <div className="absolute bottom-0 left-0 right-0 h-32">
            <div className="absolute bottom-4 left-4 w-2 h-2 bg-pink-300 rounded-full opacity-70"></div>
            <div className="absolute bottom-8 left-8 w-1 h-1 bg-pink-300 rounded-full opacity-50"></div>
            <div className="absolute bottom-6 left-12 w-1.5 h-1.5 bg-pink-300 rounded-full opacity-60"></div>
            <div className="absolute bottom-12 left-16 w-1 h-1 bg-pink-300 rounded-full opacity-40"></div>
            <div className="absolute bottom-2 left-20 w-1 h-1 bg-pink-300 rounded-full opacity-50"></div>
            <div className="absolute bottom-16 left-6 w-1 h-1 bg-pink-300 rounded-full opacity-30"></div>
            <div className="absolute bottom-10 left-24 w-2 h-2 bg-pink-300 rounded-full opacity-60"></div>
            <div className="absolute bottom-3 left-28 w-1 h-1 bg-pink-300 rounded-full opacity-40"></div>
            <div className="absolute bottom-14 left-32 w-1.5 h-1.5 bg-pink-300 rounded-full opacity-50"></div>
            <div className="absolute bottom-7 left-36 w-1 h-1 bg-pink-300 rounded-full opacity-35"></div>
            
            {/* Right side dots */}
            <div className="absolute bottom-5 right-4 w-1.5 h-1.5 bg-pink-300 rounded-full opacity-60"></div>
            <div className="absolute bottom-9 right-8 w-1 h-1 bg-pink-300 rounded-full opacity-45"></div>
            <div className="absolute bottom-2 right-12 w-2 h-2 bg-pink-300 rounded-full opacity-70"></div>
            <div className="absolute bottom-11 right-16 w-1 h-1 bg-pink-300 rounded-full opacity-40"></div>
            <div className="absolute bottom-6 right-20 w-1 h-1 bg-pink-300 rounded-full opacity-50"></div>
            <div className="absolute bottom-13 right-10 w-1.5 h-1.5 bg-pink-300 rounded-full opacity-55"></div>
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 flex flex-col h-full px-6 py-8">
          {/* Header Section */}
          <div className="mt-20 mb-6">
            <h1 className="text-white text-3xl font-bold mb-1">Hi !</h1>
            <h2 className="text-white text-4xl font-bold">Welcome</h2>
            <p className="text-white/80 text-sm mt-4 font-light">
              Let's create an account
            </p>
          </div>

          {/* Form Section */}
          <div className="flex-1 flex flex-col justify-center space-y-5">
            {/* Email or Phone Input */}
            <div>
              <input
                type="text"
                placeholder="Email or Phone Number"
                className="w-full bg-transparent border-b border-white/30 pb-2 text-white placeholder-white/60 focus:outline-none focus:border-white/80 transition-all text-sm"
              />
            </div>

            {/* Full Name Input */}
            <div>
              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-transparent border-b border-white/30 pb-2 text-white placeholder-white/60 focus:outline-none focus:border-white/80 transition-all text-sm"
              />
            </div>

            {/* Username Input */}
            <div>
              <input
                type="text"
                placeholder="Username"
                className="w-full bg-transparent border-b border-white/30 pb-2 text-white placeholder-white/60 focus:outline-none focus:border-white/80 transition-all text-sm"
              />
            </div>

            {/* Password Input */}
            <div className="relative">
              <input
                type="password"
                placeholder="Password"
                className="w-full bg-transparent border-b border-white/30 pb-2 text-white placeholder-white/60 focus:outline-none focus:border-white/80 transition-all text-sm pr-8"
              />
              <button className="absolute right-0 bottom-2 text-white/60 hover:text-white transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <p className="text-white/60 text-xs mt-1">Must contain a number and at least 8 characters</p>
            </div>

            {/* Confirm Password Input */}
            <div className="relative">
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full bg-transparent border-b border-white/30 pb-2 text-white placeholder-white/60 focus:outline-none focus:border-white/80 transition-all text-sm pr-8"
              />
              <button className="absolute right-0 bottom-2 text-white/60 hover:text-white transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <p className="text-white/60 text-xs mt-1">Must contain a number and at least 8 characters</p>
            </div>

            {/* Sign Up Button */}
            <button className="w-full bg-black text-white py-4 rounded-xl font-medium mt-6 hover:bg-gray-800 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
              Sign Up
            </button>
          </div>

          {/* Bottom Section */}
          <div className="text-center pb-8">
            <p className="text-white/80 text-sm">
              Have an account ?{' '}
              <Link href="/" className="text-white font-medium hover:underline transition-all">
                Log In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}import Link from "next/link";