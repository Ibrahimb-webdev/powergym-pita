import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Users, Trophy, Clock } from 'lucide-react';

const Home = () => {
  const motivationalQuotes = [
    "La force ne vient pas de la capacité physique, elle vient d'une volonté invincible.",
    "Votre corps peut le faire. C'est votre esprit qu'il faut convaincre.",
    "La seule mauvaise séance d'entraînement est celle que vous n'avez pas faite.",
    "Champions train, losers complain."
  ];

  const features = [
    {
      icon: <Target className="w-8 h-8 text-yellow-400" />,
      title: "Programmes Personnalisés",
      description: "Des entraînements adaptés à votre niveau et vos objectifs"
    },
    {
      icon: <Users className="w-8 h-8 text-yellow-400" />,
      title: "Communauté Motivante",
      description: "Rejoignez une communauté passionnée et soutenante"
    },
    {
      icon: <Trophy className="w-8 h-8 text-yellow-400" />,
      title: "Suivi de Progression",
      description: "Suivez vos progrès et célébrez vos victoires"
    },
    {
      icon: <Clock className="w-8 h-8 text-yellow-400" />,
      title: "Flexibilité Horaire",
      description: "Entraînez-vous sur place ou en ligne selon votre emploi du temps"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&fit=crop")'
          }}
        />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            <span className="text-yellow-400">POWER</span> GYM <span className="text-red-500">PITA</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Transformez votre vie avec nos programmes d'entraînement innovants à Pita, Guinée
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/auth"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center"
            >
              Commencer Maintenant
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link
              to="/programs"
              className="bg-transparent border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105"
            >
              Voir les Programmes
            </Link>
          </div>
        </div>
      </section>

      {/* Motivational Quote Section */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-yellow-400">
            Citation du Jour
          </h2>
          <blockquote className="text-xl md:text-2xl italic max-w-4xl mx-auto">
            "{motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]}"
          </blockquote>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Pourquoi Choisir <span className="text-red-600">Power Gym Pita</span> ?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez tous les avantages de notre salle de sport moderne et de notre plateforme en ligne
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-all transform hover:-translate-y-2">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery Teaser */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Inspiration <span className="text-yellow-400">Quotidienne</span>
            </h2>
            <p className="text-xl text-gray-300">
              Des images motivantes pour vous accompagner dans votre parcours fitness
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="relative overflow-hidden rounded-lg group">
              <img 
                src="https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" 
                alt="Motivation 1"
                className="w-full h-64 object-cover transition-transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <p className="text-white font-semibold">Force & Détermination</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-lg group">
              <img 
                src="https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" 
                alt="Motivation 2"
                className="w-full h-64 object-cover transition-transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <p className="text-white font-semibold">Cardio & Endurance</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-lg group">
              <img 
                src="https://images.pexels.com/photos/3076509/pexels-photo-3076509.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop" 
                alt="Motivation 3"
                className="w-full h-64 object-cover transition-transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <p className="text-white font-semibold">Équilibre & Sérénité</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/gallery"
              className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
            >
              Voir Plus d'Images
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Prêt à Commencer Votre Transformation ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Rejoignez Power Gym Pita dès aujourd'hui et commencez votre parcours vers une vie plus saine et plus forte.
          </p>
          <Link
            to="/auth"
            className="bg-white text-red-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 inline-flex items-center"
          >
            Inscription Gratuite
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;