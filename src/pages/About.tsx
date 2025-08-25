import React from 'react';
import { Heart, Users, Target, Award } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Heart className="w-12 h-12 text-red-500" />,
      title: "Passion",
      description: "Nous sommes passionnés par votre bien-être et votre réussite personnelle."
    },
    {
      icon: <Users className="w-12 h-12 text-red-500" />,
      title: "Communauté",
      description: "Nous créons une communauté unie et bienveillante pour tous."
    },
    {
      icon: <Target className="w-12 h-12 text-red-500" />,
      title: "Objectifs",
      description: "Nous vous aidons à atteindre et dépasser tous vos objectifs fitness."
    },
    {
      icon: <Award className="w-12 h-12 text-red-500" />,
      title: "Excellence",
      description: "Nous nous engageons à fournir des services de la plus haute qualité."
    }
  ];

  const team = [
    {
      name: "Mamadou Diallo",
      role: "Fondateur & Coach Principal",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
    },
    {
      name: "Aissatou Bah",
      role: "Coach Fitness & Yoga",
      image: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
    },
    {
      name: "Ibrahima Sow",
      role: "Coach Musculation",
      image: "https://images.pexels.com/photos/1300526/pexels-photo-1300526.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-black to-gray-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            À Propos de <span className="text-yellow-400">Power Gym Pita</span>
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Découvrez notre histoire, notre mission et notre engagement envers votre transformation physique et mentale.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Notre Histoire</h2>
              <div className="space-y-4 text-gray-600 text-lg">
                <p>
                  Power Gym Pita est né d'une vision simple mais puissante : démocratiser l'accès au fitness 
                  et encourager tous les habitants de Pita à adopter un mode de vie sain et actif.
                </p>
                <p>
                  Fondée en 2024, notre salle de sport hybride combine l'expérience traditionnelle 
                  de l'entraînement en salle avec les avantages de la technologie moderne, offrant 
                  des programmes en ligne accessibles à tous.
                </p>
                <p>
                  Nous croyons fermement que le sport n'a pas d'âge, pas de limite et que chaque 
                  personne mérite d'avoir accès à des outils et un accompagnement de qualité pour 
                  atteindre ses objectifs personnels.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
                alt="Notre salle de sport"
                className="rounded-lg shadow-xl w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-yellow-400 text-black p-4 rounded-lg shadow-lg">
                <p className="font-bold text-2xl">500+</p>
                <p className="text-sm">Membres Actifs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Notre Mission</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Inspirer, motiver et accompagner chaque personne dans sa quête d'une vie plus saine 
              et plus épanouie, quel que soit son niveau de départ.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Notre Équipe</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Rencontrez nos coachs professionnels dévoués à votre réussite
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6 overflow-hidden rounded-full w-48 h-48 mx-auto">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform group-hover:scale-110"
                  />
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-red-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600">
                  Coach certifié avec plusieurs années d'expérience dans l'accompagnement personnalisé.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-yellow-400 mb-2">500+</p>
              <p className="text-xl">Membres Actifs</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-yellow-400 mb-2">50+</p>
              <p className="text-xl">Programmes Disponibles</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-yellow-400 mb-2">3</p>
              <p className="text-xl">Coachs Certifiés</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-yellow-400 mb-2">24/7</p>
              <p className="text-xl">Support En Ligne</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;