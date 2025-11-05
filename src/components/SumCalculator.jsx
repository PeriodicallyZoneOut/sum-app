import React, { useState, useEffect } from 'react';
import { Calculator, AlertCircle, CheckCircle, Zap } from 'lucide-react';

/**
 * SumCalculator Component
 * A React component that calculates the sum of two numbers with visual feedback
 * Demonstrates: useState, controlled inputs, event handling, conditional rendering
 */
const SumCalculator = () => {
  // State management using React Hooks
  const [number1, setNumber1] = useState('');
  const [number2, setNumber2] = useState('');
  const [sum, setSum] = useState(null);
  const [error, setError] = useState('');
  const [isCalculating, setIsCalculating] = useState(false);
  const [inputFocused, setInputFocused] = useState(null);
  const [hasCalculated, setHasCalculated] = useState(false);

  /**
   * Effect to clear error message after 3 seconds
   * Demonstrates: useEffect hook, cleanup
   */
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  /**
   * Handles input changes for controlled components
   * @param {Event} e - Input change event
   * @param {Function} setter - State setter function
   */
  const handleInputChange = (e, setter) => {
    const value = e.target.value;
    setter(value);
    // Clear error and sum when user types
    if (error) setError('');
    if (sum !== null) setSum(null);
  };

  /**
   * Validates inputs and calculates sum
   * Demonstrates: input validation, state updates, conditional logic
   */
  const calculateSum = () => {
    // Reset states
    setError('');
    setSum(null);
    setIsCalculating(true);

    // Simulate calculation delay for visual effect
    setTimeout(() => {
      // Validation: Check if inputs are empty
      if (number1.trim() === '' || number2.trim() === '') {
        setError('Both fields are required!');
        setIsCalculating(false);
        return;
      }

      // Validation: Check if inputs are valid numbers
      const num1 = parseFloat(number1);
      const num2 = parseFloat(number2);

      if (isNaN(num1) || isNaN(num2)) {
        setError('Please enter valid numbers!');
        setIsCalculating(false);
        return;
      }

      // Calculate and display sum
      const result = num1 + num2;
      setSum(result);
      setHasCalculated(true);
      setIsCalculating(false);
    }, 500);
  };

  /**
   * Handles Enter key press in input fields
   */
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      calculateSum();
    }
  };

  /**
   * Resets all states to initial values
   */
  const resetCalculator = () => {
    setNumber1('');
    setNumber2('');
    setSum(null);
    setError('');
    setHasCalculated(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Calculator Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:shadow-3xl">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Calculator className="w-8 h-8 animate-pulse" />
              <h1 className="text-3xl font-bold">Sum Calculator</h1>
            </div>
          </div>

          {/* Input Section */}
          <div className="p-8 space-y-6">
            {/* Number 1 Input */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-500" />
                Number 1
              </label>
              <input
                type="text"
                value={number1}
                onChange={(e) => handleInputChange(e, setNumber1)}
                onKeyPress={handleKeyPress}
                onFocus={() => setInputFocused(1)}
                onBlur={() => setInputFocused(null)}
                placeholder="Enter first number"
                className={`w-full px-4 py-3 border-2 rounded-lg transition-all duration-300 outline-none
                  ${inputFocused === 1 
                    ? 'border-blue-500 shadow-lg scale-105 bg-blue-50' 
                    : 'border-gray-300 hover:border-blue-300'
                  }
                  ${error && number1.trim() === '' ? 'border-red-300 bg-red-50' : ''}
                `}
              />
            </div>

            {/* Number 2 Input */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-500" />
                Number 2
              </label>
              <input
                type="text"
                value={number2}
                onChange={(e) => handleInputChange(e, setNumber2)}
                onKeyPress={handleKeyPress}
                onFocus={() => setInputFocused(2)}
                onBlur={() => setInputFocused(null)}
                placeholder="Enter second number"
                className={`w-full px-4 py-3 border-2 rounded-lg transition-all duration-300 outline-none
                  ${inputFocused === 2 
                    ? 'border-blue-500 shadow-lg scale-105 bg-blue-50' 
                    : 'border-gray-300 hover:border-blue-300'
                  }
                  ${error && number2.trim() === '' ? 'border-red-300 bg-red-50' : ''}
                `}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={calculateSum}
                disabled={isCalculating}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold text-white transition-all duration-300 transform
                  ${isCalculating
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl'
                  }
                `}
              >
                {isCalculating ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                    Calculating...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Calculator className="w-5 h-5" />
                    Calculate Sum
                  </span>
                )}
              </button>

              {hasCalculated && (
                <button
                  onClick={resetCalculator}
                  className="px-6 py-3 rounded-lg font-semibold text-indigo-600 border-2 border-indigo-600 hover:bg-indigo-50 transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  Reset
                </button>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-3 p-4 bg-red-50 border-2 border-red-200 rounded-lg animate-shake">
                <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0" />
                <p className="text-red-700 font-medium">{error}</p>
              </div>
            )}

            {/* Result Display */}
            {sum !== null && !error && (
              <div className="mt-6 p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl animate-fadeIn">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <CheckCircle className="w-6 h-6 text-green-600 animate-bounce" />
                  <h3 className="text-lg font-bold text-gray-700">Result</h3>
                </div>
                <div className="text-center">
                  <p className="text-gray-600 text-sm mb-2">
                    {number1} + {number2} =
                  </p>
                  <p className="text-5xl font-bold text-green-600 animate-pulse">
                    {sum}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Footer Info */}
          <div className="bg-gray-50 p-4 border-t border-gray-200">
            <p className="text-center text-xs text-gray-500">
              <strong>Tip:</strong> Press Enter to calculate quickly
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SumCalculator;
