'use client';

import { useState } from 'react';
import { Brain, BookOpen, Target, FileText, TrendingUp, Award, Clock, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const [selectedSubject, setSelectedSubject] = useState('all');

  const subjects = [
    { id: 'math', name: 'Mathematics', icon: '📐', color: 'bg-blue-500', questions: 1250 },
    { id: 'physics', name: 'Physics', icon: '⚡', color: 'bg-purple-500', questions: 980 },
    { id: 'chemistry', name: 'Chemistry', icon: '🧪', color: 'bg-green-500', questions: 870 },
    { id: 'biology', name: 'Biology', icon: '🧬', color: 'bg-emerald-500', questions: 1100 },
    { id: 'history', name: 'History', icon: '📜', color: 'bg-amber-500', questions: 750 },
    { id: 'english', name: 'English', icon: '📖', color: 'bg-red-500', questions: 890 },
  ];

  const recentActivity = [
    { subject: 'Mathematics', activity: 'Completed Quiz', score: 85, time: '2 hours ago' },
    { subject: 'Physics', activity: 'Reviewed Flashcards', score: 92, time: '5 hours ago' },
    { subject: 'Chemistry', activity: 'Read Theory Notes', score: null, time: '1 day ago' },
  ];

  const stats = {
    questionsCompleted: 342,
    averageScore: 87,
    studyStreak: 12,
    hoursStudied: 48,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <div className="flex items-center space-x-2 cursor-pointer">
                <Brain className="w-8 h-8 text-primary-600" />
                <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                  ExamPrep Pro
                </span>
              </div>
            </Link>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                <span className="font-semibold">12 Day Streak</span> 🔥
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                S
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome back, Student!</h1>
          <p className="text-gray-600">Ready to continue your learning journey?</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-2">
              <Target className="w-8 h-8 text-primary-600" />
              <span className="text-2xl font-bold text-gray-900">{stats.questionsCompleted}</span>
            </div>
            <p className="text-sm text-gray-600">Questions Completed</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-2">
              <Award className="w-8 h-8 text-green-600" />
              <span className="text-2xl font-bold text-gray-900">{stats.averageScore}%</span>
            </div>
            <p className="text-sm text-gray-600">Average Score</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8 text-orange-600" />
              <span className="text-2xl font-bold text-gray-900">{stats.studyStreak}</span>
            </div>
            <p className="text-sm text-gray-600">Day Streak</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-8 h-8 text-purple-600" />
              <span className="text-2xl font-bold text-gray-900">{stats.hoursStudied}h</span>
            </div>
            <p className="text-sm text-gray-600">Hours Studied</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Study Modes */}
          <div className="lg:col-span-2 space-y-6">
            {/* Study Modes */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Study Modes</h2>

              <div className="grid md:grid-cols-3 gap-4">
                <Link href="/mcq">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl cursor-pointer hover:shadow-lg transition group">
                    <div className="bg-primary-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">MCQ Practice</h3>
                    <p className="text-sm text-gray-600 mb-4">Test your knowledge with practice questions</p>
                    <div className="flex items-center text-primary-600 font-semibold text-sm">
                      Start Quiz <ChevronRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </Link>

                <Link href="/flashcards">
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl cursor-pointer hover:shadow-lg transition group">
                    <div className="bg-purple-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Flashcards</h3>
                    <p className="text-sm text-gray-600 mb-4">Review concepts with interactive cards</p>
                    <div className="flex items-center text-purple-600 font-semibold text-sm">
                      Review Cards <ChevronRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </Link>

                <Link href="/notes">
                  <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl cursor-pointer hover:shadow-lg transition group">
                    <div className="bg-green-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Theory Notes</h3>
                    <p className="text-sm text-gray-600 mb-4">Study comprehensive topic notes</p>
                    <div className="flex items-center text-green-600 font-semibold text-sm">
                      Read Notes <ChevronRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </Link>
              </div>
            </div>

            {/* Subjects */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Subjects</h2>

              <div className="grid md:grid-cols-2 gap-4">
                {subjects.map((subject) => (
                  <div
                    key={subject.id}
                    className="border-2 border-gray-200 p-4 rounded-xl hover:border-primary-400 hover:shadow-md transition cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`${subject.color} w-10 h-10 rounded-lg flex items-center justify-center text-2xl`}>
                          {subject.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900">{subject.name}</h3>
                          <p className="text-xs text-gray-500">{subject.questions} questions</p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`${subject.color} h-2 rounded-full`}
                        style={{ width: `${Math.random() * 40 + 30}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Recent Activity & Progress */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>

              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="border-l-4 border-primary-400 pl-4 py-2">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold text-gray-900">{activity.subject}</h4>
                      {activity.score && (
                        <span className="text-sm font-bold text-green-600">{activity.score}%</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{activity.activity}</p>
                    <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Tips */}
            <div className="bg-gradient-to-br from-primary-600 to-purple-600 rounded-xl shadow-md p-6 text-white">
              <h2 className="text-xl font-bold mb-4">💡 Study Tip</h2>
              <p className="text-sm mb-4">
                Active recall is more effective than passive reading. Test yourself regularly with MCQs and flashcards!
              </p>
              <button className="bg-white text-primary-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-100 transition">
                Learn More
              </button>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Achievements</h2>

              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-2xl">
                    🏆
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">First Quiz</h4>
                    <p className="text-xs text-gray-500">Completed your first quiz</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-2xl">
                    🔥
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Week Streak</h4>
                    <p className="text-xs text-gray-500">7 day study streak</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl">
                    ⭐
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">High Scorer</h4>
                    <p className="text-xs text-gray-500">Scored 90%+ on 5 quizzes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
