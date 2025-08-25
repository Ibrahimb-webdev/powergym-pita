import React, { useState } from 'react';
import { Dumbbell, Heart, Flower2, Users, Clock, Target } from 'lucide-react';

const Programs = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const programs = [
    {
      id: 1,
      title: "Musculation Débutant",
      category: "musculation",
      duration: "8 semaines",
      level: "Débutant",
      participants: "Individual",
      price: "15,000 GNF/mois",
      image: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      description: "Programme parfait pour débuter en musculation avec des exercices de base et un accompagnement personnalisé.",
      features: ["3 séances/semaine", "Coaching personnalisé", "Suivi nutritionnel", "Accès salle libre"]
    },
    {
      id: 2,
      title: "Cardio Intensif",
      category: "cardio",
      duration: "6 semaines",
      level: "Intermédiaire",
      participants: "Groupe",
      price: "12,000 GNF/mois",
      image: "https://images.pexels.com/photos/3076509/pexels-photo-3076509.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      description: "Améliorez votre endurance et brûlez les calories avec nos séances cardio dynamiques et motivantes.",
      features: ["4 séances/semaine", "Cours collectifs", "Musique énergisante", "Suivi des performances"]
    },
    {
      id: 3,
      title: "Yoga & Relaxation",
      category: "yoga",
      duration: "Flexible",
      level: "Tous niveaux",
      participants: "Groupe",
      price: "10,000 GNF/mois",
      image: "https://images.pexels.com/photos/3822864/pexels-photo-3822864.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      description: "Trouvez l'équilibre entre corps et esprit avec nos cours de yoga adaptés à tous les niveaux.",
      features: ["Sessions matin/soir", "Méditation guidée", "Matériel fourni", "Ambiance apaisante"]
    },
    {
      id: 4,
      title: "Force & Puissance",
      category: "musculation",
      duration: "12 semaines",
      level: "Avancé",
      participants: "Individual",
      price: "20,000 GNF/mois",
      image: "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      description: "Programme avancé pour développer force maximale et puissance explosive avec des techniques professionnelles.",
      features: ["5 séances/semaine", "Plan nutrition pro", "Tests de performance", "Suivi médical"]
    },
    {
      id: 5,
      title: "HIIT Functional",
      category: "cardio",
      duration: "4 semaines",
      level: "Intermédiaire",
      participants: "Groupe",
      price: "14,000 GNF/mois",
      image: "https://images.pexels.com/photos/4162492/pexels-photo-4162492.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      description: "Entraînement fonctionnel haute intensité pour un maximum de résultats en un minimum de temps.",
      features: ["45min/séance", "Exercices fonctionnels", "Brûlage maximal", "Récupération active"]
    },
    {
      id: 6,
      title: "Yoga Flow Avancé",
      category: "yoga",
      duration: "10 semaines",
      level: "Avancé",
      participants: "Groupe",
      price: "13,000 GNF/mois",
      image: "https://images.pexels.com/photos/3822692/pexels-photo-3822692.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      description: "Cours de yoga dynamique avec des séquences fluides et des postures avancées pour les pratiquants expérimentés.",
      features: ["Séquences avancées", "Respiration contrôlée", "Flexibilité maximale", "Équilibre mental"]
    }
  ];

  const categories = [
    { id: 'all', label: 'Tous', icon: <Target className="w-5 h-5" /> },
    { id: 'musculation', label: 'Musculation', icon: <Dumbbell className="w-5 h-5" /> },
    { id: 'cardio', label: 'Cardio', icon: <Heart className="w-5 h-5" /> },
    { id: 'yoga', label: 'Yoga', icon: <Flower2 className="w-5 h-5" /> }
  ];

  const filteredPrograms = activeCategory === 'all' 
    ? programs 
    : programs.filter(program => program.category === activeCategory);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Débutant': return 'bg-green-100 text-green-800';
      case 'Intermédiaire': return 'bg-yellow-100 text-yellow-800';
      case 'Avancé': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Nos <span className="text-yellow-400">Programmes</span> d'Entraînement
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Découvrez notre gamme complète de programmes adaptés à tous les niveaux et objectifs
          </p>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                  activeCategory === category.id
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.icon}
                <span>{category.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPrograms.map((program) => (
              <div key={program.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 overflow-hidden">
                <div className="relative">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getLevelColor(program.level)}`}>
                      {program.level}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {program.price}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{program.title}</h3>
                  <p className="text-gray-600 mb-4">{program.description}</p>

                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{program.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{program.participants}</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    {program.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition-all transform hover:scale-105">
                    Choisir ce Programme
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-8">
            Avantages de Nos <span className="text-red-600">Programmes</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="p-6">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Programmes Personnalisés</h3>
              <p className="text-gray-600">Chaque programme est adapté à votre niveau et vos objectifs spécifiques</p>
            </div>
            
            <div className="p-6">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Accompagnement Expert</h3>
              <p className="text-gray-600">Nos coachs certifiés vous guident à chaque étape de votre progression</p>
            </div>
            
            <div className="p-6">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Flexibilité Maximale</h3>
              <p className="text-gray-600">Entraînez-vous selon votre emploi du temps, en salle ou en ligne</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;