const mongoose = require('mongoose');

const workoutSessionSchema = new mongoose.Schema({
  programId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Program',
    required: true
  },
  exercisesCompleted: [{
    exerciseId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    exerciseName: {
      type: String,
      required: true
    },
    setsCompleted: {
      type: Number,
      default: 0
    },
    repsCompleted: [{
      type: Number
    }],
    weight: [{
      type: Number // poids utilisé pour chaque série
    }],
    duration: {
      type: Number // durée en secondes
    },
    notes: {
      type: String,
      maxlength: 200
    }
  }],
  totalDuration: {
    type: Number, // durée totale de la séance en minutes
    required: true
  },
  caloriesBurned: {
    type: Number,
    default: 0
  },
  difficulty: {
    type: String,
    enum: ['very-easy', 'easy', 'medium', 'hard', 'very-hard'],
    required: true
  },
  mood: {
    type: String,
    enum: ['excellent', 'good', 'okay', 'tired', 'exhausted'],
    required: true
  },
  notes: {
    type: String,
    maxlength: 500
  },
  completedAt: {
    type: Date,
    default: Date.now
  }
});

const measurementSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['weight', 'body-fat', 'muscle-mass', 'chest', 'waist', 'hips', 'arms', 'thighs'],
    required: true
  },
  value: {
    type: Number,
    required: true
  },
  unit: {
    type: String,
    enum: ['kg', 'cm', '%'],
    required: true
  },
  recordedAt: {
    type: Date,
    default: Date.now
  },
  notes: {
    type: String,
    maxlength: 200
  }
});

const goalSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    maxlength: 300
  },
  category: {
    type: String,
    enum: ['weight-loss', 'muscle-gain', 'strength', 'endurance', 'flexibility', 'health', 'other'],
    required: true
  },
  targetValue: {
    type: Number
  },
  currentValue: {
    type: Number,
    default: 0
  },
  unit: {
    type: String
  },
  targetDate: {
    type: Date
  },
  isCompleted: {
    type: Boolean,
    default: false
  },
  completedAt: {
    type: Date
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  }
});

const progressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  workoutSessions: [workoutSessionSchema],
  measurements: [measurementSchema],
  goals: [goalSchema],
  streaks: {
    current: {
      type: Number,
      default: 0
    },
    longest: {
      type: Number,
      default: 0
    },
    lastWorkoutDate: {
      type: Date
    }
  },
  statistics: {
    totalWorkouts: {
      type: Number,
      default: 0
    },
    totalDuration: {
      type: Number, // en minutes
      default: 0
    },
    totalCaloriesBurned: {
      type: Number,
      default: 0
    },
    averageWorkoutDuration: {
      type: Number,
      default: 0
    },
    favoriteExerciseType: {
      type: String
    },
    monthlyStats: [{
      month: {
        type: String, // format: "2024-01"
        required: true
      },
      workouts: {
        type: Number,
        default: 0
      },
      duration: {
        type: Number,
        default: 0
      },
      calories: {
        type: Number,
        default: 0
      }
    }]
  }
}, {
  timestamps: true
});

// Méthodes pour calculer les statistiques
progressSchema.methods.updateStreaks = function() {
  const today = new Date();
  const lastWorkout = this.streaks.lastWorkoutDate;
  
  if (!lastWorkout) {
    this.streaks.current = 1;
    this.streaks.lastWorkoutDate = today;
  } else {
    const daysDiff = Math.floor((today - lastWorkout) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === 1) {
      // Séance hier, on continue la série
      this.streaks.current += 1;
      if (this.streaks.current > this.streaks.longest) {
        this.streaks.longest = this.streaks.current;
      }
    } else if (daysDiff > 1) {
      // Série cassée
      this.streaks.current = 1;
    }
    // Si daysDiff === 0, c'est le même jour, on ne change rien
    
    this.streaks.lastWorkoutDate = today;
  }
};

progressSchema.methods.updateStatistics = function() {
  const sessions = this.workoutSessions;
  
  this.statistics.totalWorkouts = sessions.length;
  this.statistics.totalDuration = sessions.reduce((sum, session) => sum + session.totalDuration, 0);
  this.statistics.totalCaloriesBurned = sessions.reduce((sum, session) => sum + session.caloriesBurned, 0);
  
  if (sessions.length > 0) {
    this.statistics.averageWorkoutDuration = Math.round(this.statistics.totalDuration / sessions.length);
  }
  
  // Mise à jour des stats mensuelles
  const currentMonth = new Date().toISOString().slice(0, 7); // "2024-01"
  let monthlyStats = this.statistics.monthlyStats.find(stat => stat.month === currentMonth);
  
  if (!monthlyStats) {
    monthlyStats = {
      month: currentMonth,
      workouts: 0,
      duration: 0,
      calories: 0
    };
    this.statistics.monthlyStats.push(monthlyStats);
  }
  
  // Recalculer les stats du mois actuel
  const currentMonthSessions = sessions.filter(session => 
    session.completedAt.toISOString().slice(0, 7) === currentMonth
  );
  
  monthlyStats.workouts = currentMonthSessions.length;
  monthlyStats.duration = currentMonthSessions.reduce((sum, session) => sum + session.totalDuration, 0);
  monthlyStats.calories = currentMonthSessions.reduce((sum, session) => sum + session.caloriesBurned, 0);
};

module.exports = mongoose.model('Progress', progressSchema);