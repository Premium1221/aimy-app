// src/app/Calendar/CalendarConnect/page.tsx
import React from 'react';
import { Calendar, Clock, ChevronRight } from 'lucide-react';

export default function CalendarConnectPage() {
  const handleGoogleConnect = () => {
    // TODO: Implement Google Calendar OAuth
    console.log('Connecting to Google Calendar...');
  };

  const handleAppleConnect = () => {
    // TODO: Implement Apple Calendar connecti
    console.log('Connecting to Apple Calendar...');
  };

  const handleSkip = () => {
    // TODO: Navigate to next page or main app
    console.log('Skipping calendar connection...');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 flex flex-col">
      {/* Header with logo */}
      <div className="flex justify-end p-6">
        <div className="w-12 h-12 bg-pink-400 rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-xl">Y</span>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        {/* Calendar illustration */}
        <div className="relative mb-8">
          <div className="w-32 h-32 bg-white rounded-lg shadow-xl flex flex-col overflow-hidden">
            {/* Calendar header */}
            <div className="bg-red-500 h-8 flex items-center justify-center relative">
              <div className="flex space-x-2">
                <div className="w-2 h-6 bg-gray-400 rounded-full"></div>
                <div className="w-2 h-6 bg-gray-400 rounded-full"></div>
                <div className="w-2 h-6 bg-gray-400 rounded-full"></div>
                <div className="w-2 h-6 bg-gray-400 rounded-full"></div>
              </div>
            </div>
            
            {/* Calendar body */}
            <div className="flex-1 p-3">
              <div className="grid grid-cols-4 gap-1 h-full">
                {[...Array(16)].map((_, i) => (
                  <div key={i} className="bg-gray-300 rounded-sm"></div>
                ))}
              </div>
              <div className="mt-2 bg-blue-500 h-1 rounded"></div>
            </div>
          </div>
          
          {/* Clock overlay */}
          <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full border-4 border-white flex items-center justify-center shadow-lg">
            <Clock className="w-8 h-8 text-yellow-800" />
          </div>
        </div>

        {/* Text content */}
        <div className="text-center mb-12">
          <h1 className="text-white text-2xl font-bold mb-4 leading-tight">
            Let's sync your calendar<br />
            for a smarter experience
          </h1>
          <p className="text-purple-200 text-base leading-relaxed max-w-xs mx-auto">
            I'll analyze your free time and existing commitments to create the perfect schedule.
          </p>
        </div>

        {/* Connection buttons */}
        <div className="w-full max-w-sm space-y-4">
          <button
            onClick={handleGoogleConnect}
            className="w-full bg-white hover:bg-gray-50 text-gray-800 font-semibold py-4 px-6 rounded-2xl shadow-lg flex items-center justify-between transition-colors duration-200"
          >
            <div className="flex items-center">
              <div className="w-6 h-6 mr-3">
                <svg viewBox="0 0 24 24" className="w-full h-full">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </div>
              <span>Connect Google Calendar</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button
            onClick={handleAppleConnect}
            className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-4 px-6 rounded-2xl shadow-lg flex items-center justify-between transition-colors duration-200"
          >
            <div className="flex items-center">
              <div className="w-6 h-6 mr-3">
                <svg viewBox="0 0 24 24" className="w-full h-full fill-current">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
              </div>
              <span>Connect Apple Calendar</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Skip button */}
      <div className="pb-8 px-6">
        <button
          onClick={handleSkip}
          className="w-full text-pink-300 hover:text-pink-200 font-medium py-3 transition-colors duration-200"
        >
          Skip for now
        </button>
      </div>

      {/* Background decoration */}
      <div className="fixed bottom-0 right-0 w-64 h-64 opacity-20">
        <div className="w-full h-full bg-gradient-to-tl from-pink-500 to-transparent rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}