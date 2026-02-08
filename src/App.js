
import React from 'react'
import { useGlobalContext } from './context/context'

import SetupForm from './components/SetupForm'
import Loading from './components/loading'
import Modal from './components/modal'

function App() {
  const {
    waiting,
    loading,
    questions,
    index,
    correct,
    nextQuestion,
    checkAnswer,
    isModalOpen
  } = useGlobalContext()

  if (waiting) {
    return <SetupForm />
  }

  if (loading) {
    return <Loading />
  }

  const { question, incorrect_answers, correct_answer } = questions[index]

  let answers = [...incorrect_answers]
  const randomIndex = Math.floor(Math.random() * (answers.length + 1))
  answers.splice(randomIndex, 0, correct_answer)

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      {isModalOpen && <Modal />}

      <section className="quiz bg-white w-full max-w-xl p-6 rounded-xl shadow-md">
        <p className="correct-answers text-sm text-gray-500 mb-4 text-right">
          correct answers : {correct}/{index}
        </p>

        <article className="container">
          <h2
            className="text-lg font-semibold mb-6 text-center"
            dangerouslySetInnerHTML={{ __html: question }}
          />

          <div className="btn-container grid gap-3">
            {answers.map((answer, index) => (
              <button
                key={index}
                className="answer-btn w-full border border-gray-300 rounded-lg py-2 px-4  hover:bg-[#e0d7f2] transition"
                onClick={() => checkAnswer(correct_answer === answer)}
                dangerouslySetInnerHTML={{ __html: answer }}
              />
            ))}
          </div>
        </article>

        <button className="next-question mt-6 w-full py-3 rounded-lg bg-[#ede7f6] text-[#4527a0] hover:bg-[#e0d7f2] transition"
          onClick={nextQuestion}
        >
          next question
        </button>
      </section>
    </main>
  )
}

export default App