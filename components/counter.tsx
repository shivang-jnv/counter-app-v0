"use client"

import { useState } from "react"

export default function Counter() {
  const [count, setCount] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleIncrement = () => {
    triggerAnimation()
    setCount((prev) => prev + 1)
  }

  const handleDecrement = () => {
    triggerAnimation()
    setCount((prev) => prev - 1)
  }

  const handleReset = () => {
    triggerAnimation()
    setCount(0)
  }

  const triggerAnimation = () => {
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 200)
  }

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-md w-full mx-auto border border-gray-100">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Counter App</h1>
        <p className="text-gray-600 text-sm md:text-base">A modern counting experience</p>
      </div>

      {/* Counter Display */}
      <div className="text-center mb-8">
        <div className="relative">
          <div
            className={`text-6xl md:text-7xl font-bold text-gray-900 transition-all duration-200 ${
              isAnimating ? "scale-110 text-gray-700" : "scale-100"
            }`}
          >
            {count}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-200 to-transparent h-px top-1/2 opacity-20"></div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="space-y-4">
        {/* Increment and Decrement */}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={handleDecrement}
            className="h-14 text-lg font-semibold border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-all duration-200 hover:scale-105 active:scale-95 bg-transparent rounded-lg flex items-center justify-center"
          >
            <span className="text-2xl mr-2">−</span>
            Decrease
          </button>
          <button
            onClick={handleIncrement}
            className="h-14 text-lg font-semibold bg-gray-900 hover:bg-gray-800 transition-all duration-200 hover:scale-105 active:scale-95 text-white rounded-lg flex items-center justify-center"
          >
            <span className="text-2xl mr-2">+</span>
            Increase
          </button>
        </div>

        {/* Reset Button */}
        <button
          onClick={handleReset}
          className="w-full h-12 text-base font-medium border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700 transition-all duration-200 hover:scale-105 active:scale-95 bg-transparent rounded-lg"
        >
          Reset to Zero
        </button>
      </div>

      {/* Status Indicator */}
      <div className="mt-6 text-center">
        <div className="inline-flex items-center space-x-2 text-sm text-gray-500">
          <div
            className={`w-2 h-2 rounded-full transition-colors duration-300 ${
              count > 0 ? "bg-gray-600" : count < 0 ? "bg-gray-400" : "bg-gray-300"
            }`}
          ></div>
          <span>{count > 0 ? "Positive" : count < 0 ? "Negative" : "Zero"}</span>
        </div>
      </div>
    </div>
  )
}
