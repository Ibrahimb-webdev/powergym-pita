const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Le nom est requis'],
    trim: true,
    maxlength: [100, 'Le nom ne peut pas dépasser 100 caractères']
  },
  age: {
    type: Number,
    min: [13, 'L\'âge minimum est 13 ans'],
    max: [100, 'L\'âge maximum est 100 ans']
  },
  program: {
    type: String,
    required: [true, 'Le programme suivi est requis'],
    trim: true
  },
  testimonial: {
    type: String,
    required: [true, 'Le témoignage est requis'],
    trim: true,
    maxlength: [1000, 'Le témoignage ne peut pas dépasser 1000 caractères']
  },
  achievement: {
    type: String,
    required: [true, 'L\'accomplissement est requis'],
    trim: true,
    maxlength: [200, 'L\'accomplissement ne peut pas dépasser 200 caractères']
  },
  rating: {
    type: Number,
    required: [true, 'La note est requise'],
    min: [1, 'La note minimum est 1'],
    max: [5, 'La note maximum est 5']
  },
  imageUrl: {
    type: String,
    trim: true
  },
  isApproved: {
    type: Boolean,
    default: false
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approvedAt: {
    type: Date
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  category: {
    type: String,
    enum: ['weight-loss', 'muscle-gain', 'strength', 'endurance', 'flexibility', 'health', 'transformation'],
    required: true
  },
  beforeStats: {
    weight: Number,
    bodyFat: Number,
    measurements: {
      chest: Number,
      waist: Number,
      hips: Number,
      arms: Number,
      thighs: Number
    }
  },
  afterStats: {
    weight: Number,
    bodyFat: Number,
    measurements: {
      chest: Number,
      waist: Number,
      hips: Number,
      arms: Number,
      thighs: Number
    }
  },
  transformationPeriod: {
    type: Number, // en mois
    min: [1, 'La période minimum est 1 mois']
  },
  tags: [{
    type: String,
    trim: true
  }],
  likes: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    likedAt: {
      type: Date,
      default: Date.now
    }
  }],
  comments: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    comment: {
      type: String,
      required: true,
      maxlength: 500
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    isApproved: {
      type: Boolean,
      default: false
    }
  }]
}, {
  timestamps: true
});

// Index pour optimiser les requêtes
testimonialSchema.index({ isApproved: 1, isPublic: 1, createdAt: -1 });
testimonialSchema.index({ category: 1, rating: -1 });
testimonialSchema.index({ isFeatured: 1 });

// Méthode pour approuver un témoignage
testimonialSchema.methods.approve = function(userId) {
  this.isApproved = true;
  this.approvedBy = userId;
  this.approvedAt = new Date();
  return this.save();
};

// Méthode pour ajouter un like
testimonialSchema.methods.toggleLike = function(userId) {
  const existingLike = this.likes.find(like => like.user.toString() === userId.toString());
  
  if (existingLike) {
    // Retirer le like
    this.likes = this.likes.filter(like => like.user.toString() !== userId.toString());
  } else {
    // Ajouter le like
    this.likes.push({ user: userId });
  }
  
  return this.save();
};

// Méthode pour calculer les statistiques de transformation
testimonialSchema.methods.getTransformationStats = function() {
  const stats = {};
  
  if (this.beforeStats && this.afterStats) {
    if (this.beforeStats.weight && this.afterStats.weight) {
      stats.weightChange = this.afterStats.weight - this.beforeStats.weight;
    }
    
    if (this.beforeStats.bodyFat && this.afterStats.bodyFat) {
      stats.bodyFatChange = this.afterStats.bodyFat - this.beforeStats.bodyFat;
    }
  }
  
  return stats;
};

module.exports = mongoose.model('Testimonial', testimonialSchema);