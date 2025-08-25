import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { User, TrendingUp, Target, Calendar, Award, Activity } from 'lucide-react';

const MemberArea = () => {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!isAuthenticated || !user) {
    return <Navigate to="/auth" replace />;
  }

  const tabs = [
    { id: 'dashboard', label: 'Tableau de Bord', icon: <TrendingUp className="w-5 h-5" /> },
    { id: 'progress', label: 'Mes Progrès', icon: <Activity className="w-5 h-5" /> },
    { id: 'goals', label: 'Mes Objectifs', icon: <Target className="w-5 h-5" /> },
    { id: 'schedule', label: 'Planning', icon: <Calendar className="w-5 h-5" /> },
    { id: 'profile', label: 'Mon Profil', icon: <User className="w-5 h-5" /> }
  ];

  const mockStats = {
    workoutsThisMonth: 12,
    totalWorkouts: 48,
    currentStreak: 5,
    caloriesBurned: 2340,
    avgWorkoutDuration: 45,
    favoriteExercise: 'Squat'
  };

  const mockProgress = [
    { exercise: 'Développé couché', current: '75kg', previous: '70kg', improvement: '+5kg' },
    { exercise: 'Squat', current: '100kg', previous: '95kg', improvement: '+5kg' },
    { exercise: 'Soulevé de terre', current: '120kg', previous: '110kg', improvement: '+10kg' },
    { exercise: 'Course 5km', current: '24min', previous: '26min', improvement: '-2min' }
  ];

  const renderDashboard = () => (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100">Séances ce mois</p>
              <p className="text-3xl font-bold">{mockStats.workoutsThisMonth}</p>
            </div>
            <Activity className="w-12 h-12 text-red-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100">Série actuelle</p>
              <p className="text-3xl font-bold">{mockStats.currentStreak} jours</p>
            </div>
            <Award className="w-12 h-12 text-yellow-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Total séances</p>
              <p className="text-3xl font-bold">{mockStats.totalWorkouts}</p>
            </div>
            <TrendingUp className="w-12 h-12 text-green-200" />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Activité Récente</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">Séance de musculation - 45min</span>
              <span className="text-gray-500 text-sm ml-auto">Hier</span>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-gray-700">Course cardio - 30min</span>
              <span className="text-gray-500 text-sm ml-auto">Il y a 2 jours</span>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span className="text-gray-700">Yoga matinal - 20min</span>
              <span className="text-gray-500 text-sm ml-auto">Il y a 3 jours</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Objectifs du Mois</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-700">Séances d'entraînement</span>
                <span className="text-gray-600">12/15</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-red-600 h-2 rounded-full" style={{ width: '80%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-700">Calories brûlées</span>
                <span className="text-gray-600">2340/3000</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-700">Temps d'entraînement</span>
                <span className="text-gray-600">9h/12h</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProgress = () => (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Évolution de mes Performances</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-800">Exercice</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-800">Performance Actuelle</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-800">Précédent</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-800">Amélioration</th>
              </tr>
            </thead>
            <tbody>
              {mockProgress.map((item, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-700">{item.exercise}</td>
                  <td className="py-3 px-4 font-semibold text-gray-800">{item.current}</td>
                  <td className="py-3 px-4 text-gray-600">{item.previous}</td>
                  <td className="py-3 px-4">
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-semibold">
                      {item.improvement}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Statistiques Générales</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-3xl font-bold text-red-600">{mockStats.avgWorkoutDuration}min</p>
            <p className="text-gray-600">Durée moyenne d'entraînement</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-3xl font-bold text-yellow-600">{mockStats.favoriteExercise}</p>
            <p className="text-gray-600">Exercice préféré</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Mon Profil</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Nom</label>
            <input
              type="text"
              value={user.name}
              readOnly
              className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={user.email}
              readOnly
              className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Niveau de fitness</label>
            <input
              type="text"
              value={user.fitnessLevel}
              readOnly
              className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Membre depuis</label>
            <input
              type="text"
              value={new Date(user.joinDate).toLocaleDateString('fr-FR')}
              readOnly
              className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'progress':
        return renderProgress();
      case 'profile':
        return renderProfile();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-12 bg-gradient-to-r from-black to-red-600 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">
            Bonjour, <span className="text-yellow-400">{user.name}</span> !
          </h1>
          <p className="text-xl">Bienvenue dans votre espace membre Power Gym Pita</p>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="py-6 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          {renderContent()}
        </div>
      </section>
    </div>
  );
};

export default MemberArea;