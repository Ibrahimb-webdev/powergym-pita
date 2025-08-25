const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  duration: {
    type: Number, // en minutes
    required: true
  },
  sets: {
    type: Number,
    default: 1
  },
  reps: {
    type: String, // ex: "10-12" ou "30 secondes"
    default: ""
  },
  restTime: {
    type: Number, // en secondes
    default: 60
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  equipment: [{
    type: String,
    trim: true
  }],
  muscleGroups: [{
    type: String,
    enum: ['chest', 'back', 'shoulders', 'arms', 'legs', 'core', 'cardio', 'full-body'],
    required: true
  }],
  videoUrl: {
    type: String,
    trim: true
  },
  imageUrl: {
    type: String,
    trim: true
  }
});

const programSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Le titre du programme est requis'],
    trim: true,
    maxlength: [100, 'Le titre ne peut pas dépasser 100 caractères']
  },
  description: {
    type: String,
    required: [true, 'La description est requise'],
    maxlength: [500, 'La description ne peut pas dépasser 500 caractères']
  },
  category: {
    type: String,
    enum: ['musculation', 'cardio', 'yoga', 'hiit', 'functional', 'stretching'],
    required: true
  },
  level: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    required: true
  },
  duration: {
    type: Number, // durée totale en semaines
    required: true,
    min: [1, 'La durée minimum est 1 semaine'],
    max: [52, 'La durée maximum est 52 semaines']
  },
  sessionsPerWeek: {
    type: Number,
    required: true,
    min: [1, 'Minimum 1 séance par semaine'],
    max: [7, 'Maximum 7 séances par semaine']
  },
  sessionDuration: {
    type: Number, // durée moyenne d'une séance en minutes
    required: true,
    min: [15, 'Durée minimum 15 minutes'],
    max: [180, 'Durée maximum 3 heures']
  },
  price: {
    type: Number,
    required: true,
    min: [0, 'Le prix ne peut pas être négatif']
  },
  currency: {
    type: String,
    default: 'GNF'
  },
  exercises: [exerciseSchema],
  features: [{
    type: String,
    trim: true
  }],
  requirements: [{
    type: String,
    trim: true
  }],
  goals: [{
    type: String,
    enum: ['weight-loss', 'muscle-gain', 'strength', 'endurance', 'flexibility', 'health'],
    required: true
  }],
  imageUrl: {
    type: String,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  enrolledUsers: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    enrolledAt: {
      type: Date,
      default: Date.now
    },
    completedSessions: {
      type: Number,
      default: 0
    },
    isCompleted: {
      type: Boolean,
      default: false
    }
  }],
  ratings: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: true
    },
    comment: {
      type: String,
      maxlength: 500
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Index pour la recherche
programSchema.index({ title: 'text', description: 'text' });
programSchema.index({ category: 1, level: 1 });

// Méthode pour calculer la note moyenne
programSchema.methods.getAverageRating = function() {
  if (this.ratings.length === 0) return 0;
  const sum = this.ratings.reduce((acc, rating) => acc + rating.rating, 0);
  return Math.round((sum / this.ratings.length) * 10) / 10;
};

module.exports = mongoose.model('Program', programSchema);