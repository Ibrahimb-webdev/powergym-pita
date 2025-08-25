import React, { useState } from 'react';
import { CheckCircle, ArrowRight, RefreshCw } from 'lucide-react';

const MotivationTest = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      id: 1,
      question: "Quelle est votre principale motivation pour faire du sport ?",
      options: [
        { text: "Améliorer ma santé générale", points: 3 },
        { text: "Perdre du poids", points: 2 },
        { text: "Gagner en force et en muscle", points: 3 },
        { text: "Réduire le stress", points: 2 },
        { text: "Avoir plus confiance en moi", points: 3 }
      ]
    },
    {
      id: 2,
      question: "À quelle fréquence êtes-vous prêt(e) à vous entraîner ?",
      options: [
        { text: "1-2 fois par semaine", points: 1 },
        { text: "3-4 fois par semaine", points: 3 },
        { text: "5-6 fois par semaine", points: 4 },
        { text: "Tous les jours", points: 5 },
        { text: "Quand j'ai le temps", points: 1 }
      ]
    },
    {
      id: 3,
      question: "Comment réagissez-vous face aux obstacles ?",
      options: [
        { text: "J'abandonne rapidement", points: 1 },
        { text: "Je prends une pause puis je recommence", points: 2 },
        { text: "Je trouve des solutions alternatives", points: 4 },
        { text: "Je redouble d'efforts", points: 5 },
        { text: "Je demande de l'aide", points: 3 }
      ]
    },
    {
      id: 4,
      question: "Qu'est-ce qui vous motive le plus pendant l'entraînement ?",
      options: [
        { text: "Voir mes progrès", points: 4 },
        { text: "L'encouragement des autres", points: 2 },
        { text: "Dépasser mes limites", points: 5 },
        { text: "Me sentir bien après", points: 3 },
        { text: "Atteindre mes objectifs", points: 4 }
      ]
    },
    {
      id: 5,
      question: "Comment définissez-vous le succès dans le fitness ?",
      options: [
        { text: "Atteindre mon poids idéal", points: 2 },
        { text: "Être en bonne santé", points: 3 },
        { text: "Surpasser mes performances précédentes", points: 4 },
        { text: "Me sentir bien dans ma peau", points: 3 },
        { text: "Inspirer les autres", points: 5 }
      ]
    }
  ];

  const handleAnswer = (points: number) => {
    const newAnswers = [...answers, points];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const calculateResults = () => {
    const totalPoints = answers.reduce((sum, points) => sum + points, 0);
    const maxPoints = questions.length * 5;
    const percentage = (totalPoints / maxPoints) * 100;

    if (percentage >= 80) {
      return {
        level: "Très Motivé(e)",
        color: "text-green-600",
        bgColor: "bg-green-100",
        description: "Félicitations ! Vous avez une motivation exceptionnelle. Vous êtes prêt(e) à relever tous les défis et à atteindre vos objectifs les plus ambitieux.",
        recommendations: [
          "Fixez-vous des objectifs élevés et mesurables",
          "Variez vos entraînements pour maintenir l'intérêt",
          "Devenez un modèle pour les autres membres",
          "Participez à des compétitions ou défis"
        ],
        program: "Programme Élite - Entraînement intensif avec coaching premium"
      };
    } else if (percentage >= 60) {
      return {
        level: "Bien Motivé(e)",
        color: "text-blue-600",
        bgColor: "bg-blue-100",
        description: "Excellente motivation ! Vous avez une bonne approche du fitness et vous êtes sur la bonne voie pour atteindre vos objectifs.",
        recommendations: [
          "Maintenez votre routine d'entraînement régulière",
          "Célébrez vos petites victoires",
          "Rejoignez des cours collectifs pour plus de motivation",
          "Suivez vos progrès avec des mesures concrètes"
        ],
        program: "Programme Intermédiaire - Entraînement structuré avec suivi personnalisé"
      };
    } else if (percentage >= 40) {
      return {
        level: "Motivation Modérée",
        color: "text-yellow-600",
        bgColor: "bg-yellow-100",
        description: "Votre motivation est présente mais pourrait être renforcée. Avec les bons outils et le bon accompagnement, vous pouvez considérablement améliorer vos résultats.",
        recommendations: [
          "Commencez par de petits objectifs réalisables",
          "Trouvez un partenaire d'entraînement",
          "Récompensez-vous pour vos efforts",
          "Consultez un coach pour un plan personnalisé"
        ],
        program: "Programme Débutant Plus - Accompagnement renforcé avec motivation externe"
      };
    } else {
      return {
        level: "Besoin de Motivation",
        color: "text-red-600",
        bgColor: "bg-red-100",
        description: "Ne vous découragez pas ! Tout le monde commence quelque part. Avec le bon accompagnement et des objectifs adaptés, vous pouvez développer une motivation solide.",
        recommendations: [
          "Commencez très progressivement",
          "Trouvez des activités que vous aimez vraiment",
          "Demandez un coaching personnalisé intensif",
          "Focalisez-vous sur les bénéfices immédiats (énergie, humeur)"
        ],
        program: "Programme Découverte - Introduction douce au fitness avec accompagnement privilégié"
      };
    }
  };

  const restartTest = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
  };

  if (showResults) {
    const results = calculateResults();
    
    return (
      <div className="pt-16">
        <section className="py-20 bg-gradient-to-r from-green-500 to-blue-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">
              Vos <span className="text-yellow-300">Résultats</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Découvrez votre niveau de motivation et nos recommandations personnalisées
            </p>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="text-center mb-8">
                <div className={`inline-block px-6 py-3 rounded-full text-2xl font-bold ${results.bgColor} ${results.color} mb-4`}>
                  {results.level}
                </div>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  {results.description}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Recommandations</h3>
                  <ul className="space-y-3">
                    {results.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                        <span className="text-gray-600">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Programme Recommandé</h3>
                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                    <p className="text-gray-800 font-semibold">{results.program}</p>
                  </div>
                  
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold text-gray-800 mb-3">Prochaines étapes :</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-gray-600">Créer votre compte membre</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-gray-600">Choisir votre programme</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-gray-600">Planifier votre première séance</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={restartTest}
                  className="flex items-center justify-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition-all"
                >
                  <RefreshCw size={20} />
                  <span>Refaire le Test</span>
                </button>
                <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-all">
                  Commencer Mon Programme
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Test de <span className="text-yellow-400">Motivation</span>
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Découvrez votre niveau de motivation et recevez des recommandations personnalisées pour votre parcours fitness
          </p>
        </div>
      </section>

      {/* Progress Bar */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-semibold text-gray-600">
                Question {currentQuestion + 1} sur {questions.length}
              </span>
              <span className="text-sm font-semibold text-gray-600">
                {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-red-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Question Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
                {questions[currentQuestion].question}
              </h2>

              <div className="space-y-4">
                {questions[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option.points)}
                    className="w-full text-left p-4 border-2 border-gray-200 rounded-lg hover:border-red-500 hover:bg-red-50 transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-gray-800 group-hover:text-red-600 transition-colors">
                        {option.text}
                      </span>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-colors" />
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-8 text-center text-gray-500">
                <p className="text-sm">
                  Répondez honnêtement pour obtenir des résultats personnalisés
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MotivationTest;