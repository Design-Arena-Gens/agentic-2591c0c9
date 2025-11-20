'use client';

import { useState } from 'react';
import { Brain, ChevronLeft, ChevronRight, CheckCircle, XCircle, Award, RotateCcw } from 'lucide-react';
import Link from 'next/link';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  subject: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

const sampleQuestions: Question[] = [
  {
    id: 1,
    question: "What is the derivative of x² with respect to x?",
    options: ["x", "2x", "x²", "2"],
    correctAnswer: 1,
    explanation: "Using the power rule: d/dx(xⁿ) = n·xⁿ⁻¹, so d/dx(x²) = 2x¹ = 2x",
    subject: "Mathematics",
    difficulty: "Easy"
  },
  {
    id: 2,
    question: "Which law states that energy cannot be created or destroyed?",
    options: ["Newton's First Law", "Law of Conservation of Energy", "Law of Thermodynamics", "Einstein's Law"],
    correctAnswer: 1,
    explanation: "The Law of Conservation of Energy states that energy can neither be created nor destroyed, only converted from one form to another.",
    subject: "Physics",
    difficulty: "Easy"
  },
  {
    id: 3,
    question: "What is the chemical formula for glucose?",
    options: ["C₆H₁₂O₆", "C₁₂H₂₂O₁₁", "CH₄", "H₂O"],
    correctAnswer: 0,
    explanation: "Glucose is a simple sugar with the molecular formula C₆H₁₂O₆, consisting of 6 carbon atoms, 12 hydrogen atoms, and 6 oxygen atoms.",
    subject: "Chemistry",
    difficulty: "Easy"
  },
  {
    id: 4,
    question: "What is the integral of 1/x with respect to x?",
    options: ["ln(x) + C", "x²/2 + C", "1/x² + C", "e^x + C"],
    correctAnswer: 0,
    explanation: "The integral of 1/x is ln|x| + C, where C is the constant of integration. This is a fundamental integration formula.",
    subject: "Mathematics",
    difficulty: "Medium"
  },
  {
    id: 5,
    question: "What is the unit of electric current?",
    options: ["Volt", "Ampere", "Ohm", "Watt"],
    correctAnswer: 1,
    explanation: "The Ampere (A) is the SI unit of electric current. It measures the rate of flow of electric charge.",
    subject: "Physics",
    difficulty: "Easy"
  },
  {
    id: 6,
    question: "Which organelle is known as the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Apparatus"],
    correctAnswer: 2,
    explanation: "Mitochondria are called the powerhouse of the cell because they produce ATP, the energy currency of the cell, through cellular respiration.",
    subject: "Biology",
    difficulty: "Easy"
  },
  {
    id: 7,
    question: "What is the value of π (pi) to two decimal places?",
    options: ["3.12", "3.14", "3.16", "3.18"],
    correctAnswer: 1,
    explanation: "π (pi) is approximately 3.14159..., which rounds to 3.14 to two decimal places. It represents the ratio of a circle's circumference to its diameter.",
    subject: "Mathematics",
    difficulty: "Easy"
  },
  {
    id: 8,
    question: "What is the pH of a neutral solution at 25°C?",
    options: ["0", "7", "14", "1"],
    correctAnswer: 1,
    explanation: "A neutral solution has a pH of 7 at 25°C. Solutions with pH < 7 are acidic, and those with pH > 7 are basic.",
    subject: "Chemistry",
    difficulty: "Easy"
  },
  {
    id: 9,
    question: "What is Newton's Second Law of Motion?",
    options: ["F = ma", "E = mc²", "V = IR", "PV = nRT"],
    correctAnswer: 0,
    explanation: "Newton's Second Law states that Force equals mass times acceleration (F = ma). It describes the relationship between force, mass, and acceleration.",
    subject: "Physics",
    difficulty: "Medium"
  },
  {
    id: 10,
    question: "What is the quadratic formula?",
    options: ["x = -b ± √(b² - 4ac) / 2a", "x = a² + b²", "x = (a + b) / 2", "x = ab / c"],
    correctAnswer: 0,
    explanation: "The quadratic formula x = [-b ± √(b² - 4ac)] / 2a is used to solve quadratic equations of the form ax² + bx + c = 0.",
    subject: "Mathematics",
    difficulty: "Medium"
  }
];

export default function MCQPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(sampleQuestions.length).fill(null));
  const [quizComplete, setQuizComplete] = useState(false);

  const handleAnswerSelect = (index: number) => {
    if (!showResult) {
      setSelectedAnswer(index);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      const newAnswers = [...answers];
      newAnswers[currentQuestion] = selectedAnswer;
      setAnswers(newAnswers);
      setShowResult(true);
    }
  };

  const handleNext = () => {
    if (currentQuestion < sampleQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(answers[currentQuestion + 1]);
      setShowResult(answers[currentQuestion + 1] !== null);
    } else {
      setQuizComplete(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answers[currentQuestion - 1]);
      setShowResult(answers[currentQuestion - 1] !== null);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setAnswers(new Array(sampleQuestions.length).fill(null));
    setQuizComplete(false);
  };

  const calculateScore = () => {
    let correct = 0;
    answers.forEach((answer, index) => {
      if (answer === sampleQuestions[index].correctAnswer) {
        correct++;
      }
    });
    return { correct, total: sampleQuestions.length, percentage: Math.round((correct / sampleQuestions.length) * 100) };
  };

  const question = sampleQuestions[currentQuestion];
  const isCorrect = selectedAnswer === question.correctAnswer;

  if (quizComplete) {
    const score = calculateScore();
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <nav className="bg-white/80 backdrop-blur-md shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/dashboard">
                <div className="flex items-center space-x-2 cursor-pointer">
                  <Brain className="w-8 h-8 text-primary-600" />
                  <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                    ExamPrep Pro
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </nav>

        <div className="max-w-3xl mx-auto px-4 py-16">
          <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
            <div className="mb-8">
              <Award className="w-24 h-24 text-primary-600 mx-auto mb-4" />
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Quiz Complete!</h1>
              <p className="text-gray-600">Here's how you performed</p>
            </div>

            <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-xl p-8 mb-8">
              <div className="text-6xl font-bold mb-2">{score.percentage}%</div>
              <div className="text-xl">
                {score.correct} out of {score.total} correct
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-green-600">{score.correct}</div>
                <div className="text-sm text-gray-600">Correct</div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-red-600">{score.total - score.correct}</div>
                <div className="text-sm text-gray-600">Incorrect</div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">{score.total}</div>
                <div className="text-sm text-gray-600">Total</div>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <button
                onClick={handleRestart}
                className="flex items-center space-x-2 bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition shadow-md"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Try Again</span>
              </button>
              <Link href="/dashboard">
                <button className="bg-gray-200 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-300 transition">
                  Back to Dashboard
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard">
              <div className="flex items-center space-x-2 cursor-pointer">
                <Brain className="w-8 h-8 text-primary-600" />
                <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                  ExamPrep Pro
                </span>
              </div>
            </Link>
            <div className="text-sm text-gray-600">
              Question {currentQuestion + 1} of {sampleQuestions.length}
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-700">Progress</span>
            <span className="text-sm text-gray-600">
              {Math.round(((currentQuestion + 1) / sampleQuestions.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-primary-600 to-purple-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / sampleQuestions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6">
          {/* Question Header */}
          <div className="flex items-center justify-between mb-6">
            <span className="bg-primary-100 text-primary-700 px-4 py-1 rounded-full text-sm font-semibold">
              {question.subject}
            </span>
            <span className={`px-4 py-1 rounded-full text-sm font-semibold ${
              question.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
              question.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              {question.difficulty}
            </span>
          </div>

          {/* Question */}
          <h2 className="text-2xl font-bold text-gray-900 mb-8">{question.question}</h2>

          {/* Options */}
          <div className="space-y-4 mb-8">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrectOption = index === question.correctAnswer;
              const showCorrect = showResult && isCorrectOption;
              const showIncorrect = showResult && isSelected && !isCorrect;

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showResult}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    showCorrect
                      ? 'border-green-500 bg-green-50'
                      : showIncorrect
                      ? 'border-red-500 bg-red-50'
                      : isSelected
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                  } ${showResult ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{option}</span>
                    {showCorrect && <CheckCircle className="w-6 h-6 text-green-600" />}
                    {showIncorrect && <XCircle className="w-6 h-6 text-red-600" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showResult && (
            <div className={`p-6 rounded-xl ${isCorrect ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}>
              <div className="flex items-start space-x-3">
                {isCorrect ? (
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                )}
                <div>
                  <h3 className={`font-bold mb-2 ${isCorrect ? 'text-green-900' : 'text-red-900'}`}>
                    {isCorrect ? 'Correct!' : 'Incorrect'}
                  </h3>
                  <p className="text-gray-700">{question.explanation}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="flex items-center space-x-2 px-6 py-3 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>

          <div className="flex gap-4">
            {!showResult ? (
              <button
                onClick={handleSubmit}
                disabled={selectedAnswer === null}
                className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="flex items-center space-x-2 bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition shadow-md"
              >
                <span>{currentQuestion === sampleQuestions.length - 1 ? 'Finish Quiz' : 'Next Question'}</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Question Navigation Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {sampleQuestions.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentQuestion(index);
                setSelectedAnswer(answers[index]);
                setShowResult(answers[index] !== null);
              }}
              className={`w-3 h-3 rounded-full transition ${
                answers[index] !== null
                  ? answers[index] === sampleQuestions[index].correctAnswer
                    ? 'bg-green-500'
                    : 'bg-red-500'
                  : index === currentQuestion
                  ? 'bg-primary-600 w-8'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
