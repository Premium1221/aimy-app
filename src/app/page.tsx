// src/app/page.tsx
export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {/* Mobile Container - Simulates Phone on Desktop */}
      <div className="w-full max-w-sm bg-[#2d2852] relative overflow-hidden rounded-3xl shadow-2xl" style={{ height: '800px' }}>
        {/* Background Decorative Elements */}
        <div className="absolute inset-0">
          {/* Top right logo */}
          <div className="absolute top-8 right-8 w-16 h-16  rounded-full flex items-center justify-center">
            <img 
              src="AIMY_logo.svg" 
              alt="AIMY Logo" 
              className="w-25 h-120 object-contain"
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
          <div className="mt-20 mb-8">
            <h1 className="text-white text-3xl font-bold mb-1">Hi !</h1>
            <h2 className="text-white text-4xl font-bold">Welcome</h2>
            <p className="text-white/80 text-sm mt-4 font-light">
              I'm waiting for you, please enter your detail
            </p>
          </div>

          {/* Form Section */}
          <div className="flex-1 flex flex-col justify-center space-y-6">
            {/* Username/Email/Phone Input */}
            <div>
              <input
                type="text"
                placeholder="Username, Email or Phone Number"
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
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between pt-4">
              <label className="flex items-center text-white/80 text-sm cursor-pointer hover:text-white transition-colors">
                <input
                  type="checkbox"
                  className="mr-2 w-4 h-4 rounded border border-white/30 bg-transparent checked:bg-white checked:border-white focus:ring-0 focus:ring-offset-0"
                />
                Remember Me
              </label>
              <button className="text-white/80 text-sm hover:text-white transition-colors">
                Forgot Password ?
              </button>
            </div>

            {/* Login Button */}
            <button className="w-full bg-black text-white py-4 rounded-xl font-medium mt-8 hover:bg-gray-800 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
              Log In
            </button>

            {/* Calendar Connect Button */}
            <Link href="/Calendar/CalendarConnect">
              <button className="w-full bg-pink-600 text-white py-4 rounded-xl font-medium mt-4 hover:bg-pink-700 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                Connect Calendar
              </button>
            </Link>
          </div>

          {/* Bottom Section */}
          <div className="text-center pb-8">
            <p className="text-white/80 text-sm">
              Don't have an account ?{' '}
              <Link href="/signup" className="text-white font-medium hover:underline transition-all">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}import Link from 'next/link';