import React from 'react'

const Signup = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-pink-50">
      <form className="bg-white p-8 rounded-2xl shadow-lg w-87.5 border border-pink-200 space-y-4">
        
        <h2 className="text-2xl font-bold text-center text-pink-600">
          Signup Form
        </h2>

        <input
          type="text"
          placeholder="Username"
          className="w-full p-3 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />

        <button
          type="submit"
          className="w-full bg-pink-600 text-white py-3 rounded-lg font-semibold hover:bg-pink-700 transition"
        >
          Signup
        </button>
      </form>
    </div>
  )
}

export default Signup