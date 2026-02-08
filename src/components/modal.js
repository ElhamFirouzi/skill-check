import React from 'react'
import { useGlobalContext } from '../context/context'

const Modal = () => {
  const { isModalOpen, closeModal, correct, questions } = useGlobalContext()

  if (!isModalOpen) return null

  const percentage = ((correct / questions.length) * 100).toFixed(0)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
    
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative bg-white w-full max-w-md rounded-xl shadow-xl p-6 text-center">
        <h2 className="text-2xl font-bold mb-4 text-indigo-600">
          🎉 Congrats!
        </h2>
        <p className="text-gray-600 mb-6">
          You answered <span className="font-semibold">{percentage}%</span> of
          questions correctly
        </p>

        <button
          onClick={closeModal}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Play again
        </button>
      </div>
    </div>
  )
}

export default Modal