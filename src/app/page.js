"use client"

import React, { useState } from 'react';
import { Heart, Gift, Sparkles, Camera } from 'lucide-react';
import Image from 'next/image';
import kwang1 from '@/app/Screenshot 2568-12-31 at 17.05.37.png';
import kwang2 from '@/app/Screenshot 2568-12-31 at 17.05.45.png';
import kwang3 from '@/app/Screenshot 2568-12-31 at 17.06.11.png';

export default function BirthdayWebsite() {
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState(false);

  const imageArr = [kwang1, kwang2, kwang3];

  const handleUnlock = () => {
    if (password === '31/12' || password === '3112' || password === '31-12') {
      setIsUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleUnlock();
    }
  };

  // Login Page
  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-400 via-purple-400 to-indigo-500 flex items-center justify-center p-4">
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`
              }}
            >
              <Sparkles className="text-white opacity-30" size={20} />
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12 max-w-lg w-full relative z-10 transform hover:scale-105 transition-transform duration-300">
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mb-4 animate-bounce">
              <Gift className="text-white" size={40} />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Special Surprise! 🎉
            </h1>
            <p className="text-gray-600">Enter the magic date to unlock your birthday surprise</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter Your Birthday Date (DD/MM)
              </label>
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="enter ur password"
                className={`w-full px-4 py-3 rounded-xl border-2 text-black focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                  error ? 'border-red-500 shake' : 'border-gray-300'
                }`}
              />
              {error && (
                <p className="text-red-500 text-sm mt-2 animate-pulse">
                  Oops! Try again with your birthday date 🎂
                </p>
              )}
            </div>

            <button
              onClick={handleUnlock}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-pink-600 hover:to-purple-700 transform hover:scale-105 transition-all shadow-lg"
            >
              Unlock My Surprise! 🎁
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Birthday Page
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 overflow-hidden">
      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          >
            {i % 3 === 0 ? (
              <Heart className="text-pink-400 opacity-40" size={24} />
            ) : i % 3 === 1 ? (
              <Sparkles className="text-yellow-300 opacity-40" size={24} />
            ) : (
              <Gift className="text-purple-400 opacity-40" size={24} />
            )}
          </div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold text-white mb-4 animate-bounce">
            🎉 HAPPY BIRTHDAY! 🎉
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-white font-semibold">
            December 31st - Your Special Day Kwanggggg! 🎂
          </p>
        </div>

        {/* Photo Gallery */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-2 flex items-center justify-center gap-2">
              <Camera size={32} />
              <Camera size={32} />
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div 
                key={i} 
                className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all hover:shadow-2xl"
              >
                <div className="aspect-square bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
                  <div className="text-center p-6">
                    <Image src={imageArr[i - 1]} width={0} height={0} alt='' className='w-full h-full' />
                  </div>
                </div>
                <div className="p-4 bg-gradient-to-r from-pink-50 to-purple-50">
                  <p className="text-center text-gray-700 font-semibold">
                    Memory #{i} 💕
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final Message */}
        <div className="text-center max-w-2xl mx-auto bg-white/90 backdrop-blur rounded-3xl p-6 sm:p-8 shadow-2xl">
          <div className="text-4xl sm:text-5xl animate-bounce">
            🎂 🎁 🎉 🎊 🥳
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float {
          animation: float infinite ease-in-out;
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }
        .shake {
          animation: shake 0.5s;
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
      `}</style>
    </div>
  );
}
