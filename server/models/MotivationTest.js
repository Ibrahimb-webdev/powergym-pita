const mongoose = require('mongoose');

const motivationTestSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  answers: [{
    questionId: {
      type: Number,
      required: true
    },
    question: {
      type: String,
      required: true
    },
    selectedOption: {
      type: String,
      required: true
    },
    points: {
      type: Number,
      required: true
    }
  }],
  totalScore: {
    type: Number,
    required: true,
    min: 0,
    max: 25 // 5 questions × 5 points max
  },
  percentage: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  motivationLevel: {
    type: String,
    enum: ['Besoin de Motivation', 'Motivation Modérée', 'Bien Motivé(e)', 'Très Motivé(e)'],
    required: true
  },
  recommendations: [{
    type: String,
    required: true
  }],
  recommendedProgram: {
    type: String,
    required: true
  },
  completedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index pour optimiser les requêtes
motivationTestSchema.index({ userId: 1, completedAt: -1 });

// Méthode statique pour calculer le niveau de motivation
motivationTestSchema.statics.calculateMotivationLevel = function(percentage) {
  if (percentage >= 80) {
    return {
      level: "Très Motivé(e)",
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

module.exports = mongoose.model('MotivationTest', motivationTestSchema);