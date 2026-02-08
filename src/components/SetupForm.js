import React from 'react'
import { useGlobalContext } from '../context/context'

const SetupForm = () => {
  const { quiz, handleChange, handleSubmit, error } = useGlobalContext()

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <section className="w-full max-w-md bg-white shadow-lg rounded-xl p-8 py-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Quiz Setup
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex flex-col">
            <label htmlFor="amount" className="text-gray-700 font-medium mb-1">
              Number of Questions
            </label>
            <input
              type="number"
              name="amount"
              id="amount"
              value={quiz.amount}
              onChange={handleChange}
              min={1}
              max={50}
              className="appearance-none border border-gray-300 rounded-lg px-3 py-2  bg-white focus:outline-none focus:ring-2 focus:ring-[#49a49a]"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="category" className="text-gray-700 font-medium mb-1">
              Category
            </label>

            <select
              id="category"
              name="category"
              value={quiz.category}
              onChange={handleChange}
              className="appearance-none border border-gray-300 rounded-lg px-3 py-2  bg-white focus:outline-none focus:ring-2 focus:ring-[#49a49a]"
            >
              <option value="sports">Sports</option>
              <option value="history">History</option>
              <option value="politics">Politics</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label htmlFor="difficulty" className="text-gray-700 font-medium mb-1">
              Difficulty
            </label>

            <select
              id="difficulty"
              name="difficulty"
              value={quiz.difficulty}
              onChange={handleChange}
              className="appearance-none border border-gray-300 rounded-lg px-3 py-2  bg-white focus:outline-none focus:ring-2 focus:ring-[#49a49a]"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label htmlFor="type" className="text-gray-700 font-medium mb-1">
              Question Type
            </label>

            <select
              id="type"
              name="type"
              value={quiz.type}
              onChange={handleChange}
              className="appearance-none border border-gray-300 rounded-lg px-3 py-2  bg-white focus:outline-none focus:ring-2 focus:ring-[#49a49a]"
            >
              <option value="multiple">Multiple Choice</option>
              <option value="boolean">True / False</option>
            </select>
          </div>

          {error && (
            <p className="text-red-500 text-sm">
              Cannot generate questions, try different options.
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-lg border border-[#49a49a] bg-[#f0faf9] text-[#49a49a] font-medium hover:bg-[#e2f3f2] transition"
          >
            Start
          </button>

        </form>
      </section>
    </main>
  )
}

export default SetupForm
