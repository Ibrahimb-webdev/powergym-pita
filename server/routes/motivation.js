const express = require('express');
const MotivationTest = require('../models/MotivationTest');
const { auth } = require('../middleware/auth');
const { validateMotivationTest } = require('../middleware/validation');

const router = express.Router();

// Questions du test de motivation
const motivationQuestions = [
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

// Obtenir les questions du test
router.get('/questions', (req, res) => {
  try {
    res.json({
      message: 'Questions du test de motivation récupérées avec succès',
      questions: motivationQuestions
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des questions:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Soumettre le test de motivation
router.post('/submit', [auth, validateMotivationTest], async (req, res) => {
  try {
    const { answers } = req.body;

    // Valider les réponses
    if (!Array.isArray(answers) || answers.length !== 5) {
      return res.status(400).json({ message: 'Le test doit contenir exactement 5 réponses' });
    }

    // Vérifier que toutes les questions sont répondues
    const questionIds = answers.map(a => a.questionId).sort();
    const expectedIds = [1, 2, 3, 4, 5];
    
    if (!questionIds.every((id, index) => id === expectedIds[index])) {
      return res.status(400).json({ message: 'Toutes les questions doivent être répondues' });
    }

    // Calculer le score total
    const totalScore = answers.reduce((sum, answer) => sum + answer.points, 0);
    const percentage = Math.round((totalScore / 25) * 100); // 25 = score maximum possible

    // Déterminer le niveau de motivation et les recommandations
    const motivationData = MotivationTest.calculateMotivationLevel(percentage);

    // Créer le résultat du test
    const motivationTest = new MotivationTest({
      userId: req.user._id,
      answers: answers.map(answer => ({
        questionId: answer.questionId,
        question: motivationQuestions.find(q => q.id === answer.questionId)?.question || '',
        selectedOption: answer.selectedOption || '',
        points: answer.points
      })),
      totalScore,
      percentage,
      motivationLevel: motivationData.level,
      recommendations: motivationData.recommendations,
      recommendedProgram: motivationData.program
    });

    await motivationTest.save();

    res.status(201).json({
      message: 'Test de motivation complété avec succès',
      results: {
        totalScore,
        percentage,
        motivationLevel: motivationData.level,
        recommendations: motivationData.recommendations,
        recommendedProgram: motivationData.program,
        testId: motivationTest._id
      }
    });
  } catch (error) {
    console.error('Erreur lors de la soumission du test:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Obtenir l'historique des tests de l'utilisateur
router.get('/history', auth, async (req, res) => {
  try {
    const tests = await MotivationTest.find({ userId: req.user._id })
      .sort({ completedAt: -1 })
      .limit(10)
      .select('-answers'); // Exclure les réponses détaillées pour alléger la réponse

    res.json({
      message: 'Historique des tests récupéré avec succès',
      tests
    });
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'historique:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Obtenir un test spécifique avec les détails
router.get('/:testId', auth, async (req, res) => {
  try {
    const test = await MotivationTest.findOne({
      _id: req.params.testId,
      userId: req.user._id
    });

    if (!test) {
      return res.status(404).json({ message: 'Test non trouvé' });
    }

    res.json({
      message: 'Test récupéré avec succès',
      test
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du test:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Obtenir les statistiques globales des tests (pour les admins)
router.get('/admin/stats', auth, async (req, res) => {
  try {
    // Vérification basique d'admin (à améliorer avec un système de rôles)
    if (req.user.email !== 'admin@powergympita.com') {
      return res.status(403).json({ message: 'Accès refusé' });
    }

    const stats = await MotivationTest.aggregate([
      {
        $group: {
          _id: '$motivationLevel',
          count: { $sum: 1 },
          averageScore: { $avg: '$totalScore' },
          averagePercentage: { $avg: '$percentage' }
        }
      },
      {
        $sort: { averagePercentage: -1 }
      }
    ]);

    const totalTests = await MotivationTest.countDocuments();
    const recentTests = await MotivationTest.find()
      .sort({ completedAt: -1 })
      .limit(5)
      .populate('userId', 'name email')
      .select('-answers');

    res.json({
      message: 'Statistiques des tests récupérées avec succès',
      stats: {
        totalTests,
        levelDistribution: stats,
        recentTests
      }
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des statistiques:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

module.exports = router;