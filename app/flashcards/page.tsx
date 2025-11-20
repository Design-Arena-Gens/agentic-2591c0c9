'use client';

import { useState } from 'react';
import { Brain, ChevronLeft, ChevronRight, RotateCcw, Check, X, BookOpen } from 'lucide-react';
import Link from 'next/link';

interface Flashcard {
  id: number;
  front: string;
  back: string;
  subject: string;
  category: string;
}

const sampleFlashcards: Flashcard[] = [
  {
    id: 1,
    front: "What is the Pythagorean Theorem?",
    back: "In a right triangle, a² + b² = c², where c is the hypotenuse and a and b are the other two sides.",
    subject: "Mathematics",
    category: "Geometry"
  },
  {
    id: 2,
    front: "Define Photosynthesis",
    back: "The process by which plants use sunlight, water, and carbon dioxide to produce oxygen and glucose. Formula: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂",
    subject: "Biology",
    category: "Cell Biology"
  },
  {
    id: 3,
    front: "What is Newton's First Law?",
    back: "An object at rest stays at rest, and an object in motion stays in motion with the same speed and direction unless acted upon by an external force. Also known as the Law of Inertia.",
    subject: "Physics",
    category: "Mechanics"
  },
  {
    id: 4,
    front: "Define an Acid (Arrhenius definition)",
    back: "An acid is a substance that increases the concentration of hydrogen ions (H⁺) when dissolved in water.",
    subject: "Chemistry",
    category: "Acid-Base Chemistry"
  },
  {
    id: 5,
    front: "What is the derivative rule for xⁿ?",
    back: "d/dx(xⁿ) = n·xⁿ⁻¹. This is called the Power Rule of differentiation.",
    subject: "Mathematics",
    category: "Calculus"
  },
  {
    id: 6,
    front: "What is DNA?",
    back: "Deoxyribonucleic acid - a double helix molecule that carries genetic information. Made of nucleotides with bases A, T, G, and C.",
    subject: "Biology",
    category: "Genetics"
  },
  {
    id: 7,
    front: "State Ohm's Law",
    back: "V = IR, where V is voltage (volts), I is current (amperes), and R is resistance (ohms).",
    subject: "Physics",
    category: "Electricity"
  },
  {
    id: 8,
    front: "What is a mole in chemistry?",
    back: "A mole is 6.022 × 10²³ particles (Avogadro's number). It's the SI unit for amount of substance.",
    subject: "Chemistry",
    category: "Stoichiometry"
  },
  {
    id: 9,
    front: "What is the quadratic formula?",
    back: "x = [-b ± √(b² - 4ac)] / 2a, used to solve equations of the form ax² + bx + c = 0",
    subject: "Mathematics",
    category: "Algebra"
  },
  {
    id: 10,
    front: "What are the phases of mitosis?",
    back: "Prophase, Metaphase, Anaphase, Telophase (PMAT). Followed by cytokinesis to complete cell division.",
    subject: "Biology",
    category: "Cell Division"
  },
  {
    id: 11,
    front: "What is kinetic energy?",
    back: "Energy of motion. Formula: KE = ½mv², where m is mass and v is velocity.",
    subject: "Physics",
    category: "Energy"
  },
  {
    id: 12,
    front: "What is an ionic bond?",
    back: "A chemical bond formed by the electrostatic attraction between oppositely charged ions, typically between a metal and nonmetal.",
    subject: "Chemistry",
    category: "Chemical Bonding"
  }
];

export default function FlashcardsPage() {
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownCards, setKnownCards] = useState<number[]>([]);
  const [unknownCards, setUnknownCards] = useState<number[]>([]);
  const [sessionComplete, setSessionComplete] = useState(false);

  const card = sampleFlashcards[currentCard];

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleKnown = () => {
    if (!knownCards.includes(card.id) && !unknownCards.includes(card.id)) {
      setKnownCards([...knownCards, card.id]);
    }
    moveToNext();
  };

  const handleUnknown = () => {
    if (!knownCards.includes(card.id) && !unknownCards.includes(card.id)) {
      setUnknownCards([...unknownCards, card.id]);
    }
    moveToNext();
  };

  const moveToNext = () => {
    if (currentCard < sampleFlashcards.length - 1) {
      setCurrentCard(currentCard + 1);
      setIsFlipped(false);
    } else {
      setSessionComplete(true);
    }
  };

  const handlePrevious = () => {
    if (currentCard > 0) {
      setCurrentCard(currentCard - 1);
      setIsFlipped(false);
    }
  };

  const handleRestart = () => {
    setCurrentCard(0);
    setIsFlipped(false);
    setKnownCards([]);
    setUnknownCards([]);
    setSessionComplete(false);
  };

  const reviewedCount = knownCards.length + unknownCards.length;
  const percentage = reviewedCount > 0 ? Math.round((knownCards.length / reviewedCount) * 100) : 0;

  if (sessionComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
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
              <BookOpen className="w-24 h-24 text-purple-600 mx-auto mb-4" />
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Session Complete!</h1>
              <p className="text-gray-600">Great job reviewing your flashcards</p>
            </div>

            <div className="bg-gradient-to-r from-purple-600 to-primary-600 text-white rounded-xl p-8 mb-8">
              <div className="text-6xl font-bold mb-2">{percentage}%</div>
              <div className="text-xl">Cards Mastered</div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-green-50 p-6 rounded-lg">
                <div className="text-4xl font-bold text-green-600 mb-2">{knownCards.length}</div>
                <div className="text-sm text-gray-600 flex items-center justify-center">
                  <Check className="w-4 h-4 mr-1" /> Known
                </div>
              </div>
              <div className="bg-red-50 p-6 rounded-lg">
                <div className="text-4xl font-bold text-red-600 mb-2">{unknownCards.length}</div>
                <div className="text-sm text-gray-600 flex items-center justify-center">
                  <X className="w-4 h-4 mr-1" /> Review Again
                </div>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <button
                onClick={handleRestart}
                className="flex items-center space-x-2 bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition shadow-md"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Review Again</span>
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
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
              Card {currentCard + 1} of {sampleFlashcards.length}
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div className="flex gap-4">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Known: {knownCards.length}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Review: {unknownCards.length}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                <span className="text-sm text-gray-700">Not Reviewed: {sampleFlashcards.length - reviewedCount}</span>
              </div>
            </div>
            <span className="text-sm text-gray-600">
              {Math.round(((currentCard + 1) / sampleFlashcards.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-purple-600 to-primary-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${((currentCard + 1) / sampleFlashcards.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Flashcard */}
        <div className="perspective-1000 mb-8">
          <div
            onClick={handleFlip}
            className={`relative w-full h-96 cursor-pointer transition-transform duration-500 transform-style-3d ${
              isFlipped ? 'rotate-y-180' : ''
            }`}
            style={{
              transformStyle: 'preserve-3d',
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
          >
            {/* Front of Card */}
            <div
              className="absolute w-full h-full backface-hidden bg-white rounded-2xl shadow-2xl p-8 flex flex-col justify-between"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-sm font-semibold">
                    {card.subject}
                  </span>
                  <span className="text-gray-500 text-sm">{card.category}</span>
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <h2 className="text-3xl font-bold text-gray-900 text-center">{card.front}</h2>
                </div>
              </div>
              <div className="text-center text-gray-400 text-sm">Click to reveal answer</div>
            </div>

            {/* Back of Card */}
            <div
              className="absolute w-full h-full backface-hidden bg-gradient-to-br from-purple-600 to-primary-600 rounded-2xl shadow-2xl p-8 flex flex-col justify-between"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Answer
                  </span>
                  <span className="text-white/80 text-sm">{card.category}</span>
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <p className="text-2xl text-white text-center leading-relaxed">{card.back}</p>
                </div>
              </div>
              <div className="text-center text-white/80 text-sm">Click to see question</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        {isFlipped && (
          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={handleUnknown}
              className="flex items-center space-x-2 bg-red-500 text-white px-8 py-4 rounded-lg hover:bg-red-600 transition shadow-lg"
            >
              <X className="w-6 h-6" />
              <span className="font-semibold">Need Review</span>
            </button>
            <button
              onClick={handleKnown}
              className="flex items-center space-x-2 bg-green-500 text-white px-8 py-4 rounded-lg hover:bg-green-600 transition shadow-lg"
            >
              <Check className="w-6 h-6" />
              <span className="font-semibold">I Know This</span>
            </button>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevious}
            disabled={currentCard === 0}
            className="flex items-center space-x-2 px-6 py-3 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>

          <button
            onClick={moveToNext}
            className="flex items-center space-x-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition shadow-md"
          >
            <span>{currentCard === sampleFlashcards.length - 1 ? 'Finish' : 'Skip'}</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Card Indicators */}
        <div className="flex justify-center gap-2 mt-8 flex-wrap">
          {sampleFlashcards.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentCard(index);
                setIsFlipped(false);
              }}
              className={`w-3 h-3 rounded-full transition ${
                knownCards.includes(sampleFlashcards[index].id)
                  ? 'bg-green-500'
                  : unknownCards.includes(sampleFlashcards[index].id)
                  ? 'bg-red-500'
                  : index === currentCard
                  ? 'bg-purple-600 w-8'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-purple-50 border-2 border-purple-200 rounded-xl p-6">
          <h3 className="font-bold text-gray-900 mb-3">💡 How to use Flashcards</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>• Click the card to flip between question and answer</li>
            <li>• Mark cards as "I Know This" if you got it right</li>
            <li>• Mark cards as "Need Review" if you need more practice</li>
            <li>• Use spaced repetition - review unknown cards more frequently</li>
          </ul>
        </div>
      </div>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}
