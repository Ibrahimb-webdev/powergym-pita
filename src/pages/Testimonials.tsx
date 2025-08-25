import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Aminata Diallo",
      age: 28,
      program: "Programme Cardio Intensif",
      image: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      rating: 5,
      testimonial: "Power Gym Pita a complètement transformé ma vie ! J'ai perdu 15kg en 6 mois et je n'ai jamais été aussi en forme. L'équipe est fantastique et très motivante.",
      achievement: "Perte de 15kg en 6 mois",
      joinDate: "Janvier 2024"
    },
    {
      id: 2,
      name: "Ibrahima Sow",
      age: 35,
      program: "Force & Puissance",
      image: "https://images.pexels.com/photos/1300526/pexels-photo-1300526.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      rating: 5,
      testimonial: "En tant que père de famille, je n'avais pas beaucoup de temps. Mais avec Power Gym Pita et leurs programmes en ligne, j'ai pu reprendre le sport et gagner en force.",
      achievement: "Gain de 20kg au développé couché",
      joinDate: "Mars 2024"
    },
    {
      id: 3,
      name: "Fatoumata Bah",
      age: 42,
      program: "Yoga & Relaxation",
      image: "https://images.pexels.com/photos/3823489/pexels-photo-3823489.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      rating: 5,
      testimonial: "À 42 ans, je pensais qu'il était trop tard pour commencer le sport. Power Gym m'a prouvé le contraire ! Je me sens plus jeune et plus énergique que jamais.",
      achievement: "Amélioration de la flexibilité de 60%",
      joinDate: "Février 2024"
    },
    {
      id: 4,
      name: "Mamadou Diaby",
      age: 24,
      program: "Musculation Débutant",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      rating: 5,
      testimonial: "J'étais très timide et peu confiant. Power Gym Pita m'a non seulement aidé à construire mon physique, mais aussi ma confiance en moi. Merci à toute l'équipe !",
      achievement: "Gain de 12kg de masse musculaire",
      joinDate: "Avril 2024"
    },
    {
      id: 5,
      name: "Aissatou Camara",
      age: 31,
      program: "HIIT Functional",
      image: "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      rating: 5,
      testimonial: "Les entraînements HIIT de Power Gym sont incroyables ! En seulement 30 minutes, j'ai l'impression d'avoir fait 2h de sport. Résultats garantis !",
      achievement: "Amélioration de l'endurance de 40%",
      joinDate: "Mai 2024"
    },
    {
      id: 6,
      name: "Boubacar Diallo",
      age: 45,
      program: "Programme Senior",
      image: "https://images.pexels.com/photos/3757334/pexels-photo-3757334.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      rating: 5,
      testimonial: "Power Gym Pita propose des programmes adaptés à tous les âges. À 45 ans, je cours plus vite qu'à 30 ans ! L'encadrement est exceptionnel.",
      achievement: "Course 5km en moins de 25min",
      joinDate: "Décembre 2023"
    }
  ];

  const stats = [
    { number: "98%", label: "Taux de satisfaction" },
    { number: "87%", label: "Atteignent leurs objectifs" },
    { number: "4.9/5", label: "Note moyenne" },
    { number: "500+", label: "Membres satisfaits" }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Témoignages de nos <span className="text-yellow-300">Membres</span>
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Découvrez les histoires inspirantes de transformation de nos membres qui ont atteint leurs objectifs
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="p-6">
                <div className="text-4xl font-bold text-red-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Histoires de <span className="text-red-600">Réussite</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Chaque membre a sa propre histoire de transformation. Voici quelques témoignages inspirants de notre communauté.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 overflow-hidden">
                <div className="p-6">
                  {/* Quote Icon */}
                  <div className="flex justify-center mb-4">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                      <Quote className="w-6 h-6 text-red-600" />
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex justify-center mb-4">
                    {renderStars(testimonial.rating)}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-gray-600 italic text-center mb-6 leading-relaxed">
                    "{testimonial.testimonial}"
                  </p>

                  {/* Achievement Badge */}
                  <div className="text-center mb-4">
                    <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {testimonial.achievement}
                    </span>
                  </div>

                  {/* Member Info */}
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full overflow-hidden mx-auto mb-3">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800">{testimonial.name}</h3>
                    <p className="text-gray-600">{testimonial.age} ans</p>
                    <p className="text-red-600 font-medium text-sm">{testimonial.program}</p>
                    <p className="text-gray-500 text-xs mt-1">Membre depuis {testimonial.joinDate}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Types de <span className="text-red-600">Transformations</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-red-50 rounded-xl hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💪</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Gain de Force</h3>
              <p className="text-gray-600">Augmentation moyenne de 35% de la force musculaire</p>
            </div>

            <div className="text-center p-6 bg-yellow-50 rounded-xl hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏃‍♀️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Perte de Poids</h3>
              <p className="text-gray-600">Perte moyenne de 12kg en 6 mois</p>
            </div>

            <div className="text-center p-6 bg-green-50 rounded-xl hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🧘‍♂️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Bien-être Mental</h3>
              <p className="text-gray-600">95% rapportent une amélioration du moral</p>
            </div>

            <div className="text-center p-6 bg-purple-50 rounded-xl hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Énergie</h3>
              <p className="text-gray-600">Augmentation de 50% du niveau d'énergie</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Prêt à Écrire Votre Propre <span className="text-yellow-400">Histoire de Succès</span> ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Rejoignez les centaines de membres qui ont déjà transformé leur vie avec Power Gym Pita.
          </p>
          <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105">
            Commencer Ma Transformation
          </button>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;