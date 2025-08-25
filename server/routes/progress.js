const express = require('express');
const Progress = require('../models/Progress');
const Program = require('../models/Program');
const { auth } = require('../middleware/auth');
const { validateWorkoutSession } = require('../middleware/validation');

const router = express.Router();

// Obtenir les progrès de l'utilisateur
router.get('/', auth, async (req, res) => {
  try {
    let progress = await Progress.findOne({ userId: req.user._id })
      .populate('workoutSessions.programId', 'title category');

    if (!progress) {
      // Créer un nouveau profil de progression si il n'existe pas
      progress = new Progress({ userId: req.user._id });
      await progress.save();
    }

    res.json({
      message: 'Progrès récupérés avec succès',
      progress
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des progrès:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Ajouter une séance d'entraînement
router.post('/workout', [auth, validateWorkoutSession], async (req, res) => {
  try {
    const {
      programId,
      exercisesCompleted,
      totalDuration,
      caloriesBurned,
      difficulty,
      mood,
      notes
    } = req.body;

    // Vérifier que le programme existe
    const program = await Program.findById(programId);
    if (!program) {
      return res.status(404).json({ message: 'Programme non trouvé' });
    }

    let progress = await Progress.findOne({ userId: req.user._id });
    if (!progress) {
      progress = new Progress({ userId: req.user._id });
    }

    // Ajouter la nouvelle séance
    const workoutSession = {
      programId,
      exercisesCompleted: exercisesCompleted || [],
      totalDuration,
      caloriesBurned: caloriesBurned || 0,
      difficulty,
      mood,
      notes: notes || '',
      completedAt: new Date()
    };

    progress.workoutSessions.push(workoutSession);

    // Mettre à jour les statistiques
    progress.updateStreaks();
    progress.updateStatistics();

    await progress.save();

    // Mettre à jour le programme (nombre de séances complétées)
    const enrollment = program.enrolledUsers.find(
      e => e.user.toString() === req.user._id.toString()
    );
    
    if (enrollment) {
      enrollment.completedSessions += 1;
      await program.save();
    }

    res.status(201).json({
      message: 'Séance d\'entraînement enregistrée avec succès',
      workoutSession,
      streaks: progress.streaks,
      statistics: progress.statistics
    });
  } catch (error) {
    console.error('Erreur lors de l\'enregistrement de la séance:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Ajouter une mesure corporelle
router.post('/measurement', auth, async (req, res) => {
  try {
    const { type, value, unit, notes } = req.body;

    const validTypes = ['weight', 'body-fat', 'muscle-mass', 'chest', 'waist', 'hips', 'arms', 'thighs'];
    const validUnits = ['kg', 'cm', '%'];

    if (!validTypes.includes(type)) {
      return res.status(400).json({ message: 'Type de mesure invalide' });
    }

    if (!validUnits.includes(unit)) {
      return res.status(400).json({ message: 'Unité invalide' });
    }

    if (typeof value !== 'number' || value <= 0) {
      return res.status(400).json({ message: 'Valeur invalide' });
    }

    let progress = await Progress.findOne({ userId: req.user._id });
    if (!progress) {
      progress = new Progress({ userId: req.user._id });
    }

    const measurement = {
      type,
      value,
      unit,
      notes: notes || '',
      recordedAt: new Date()
    };

    progress.measurements.push(measurement);
    await progress.save();

    res.status(201).json({
      message: 'Mesure enregistrée avec succès',
      measurement
    });
  } catch (error) {
    console.error('Erreur lors de l\'enregistrement de la mesure:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Ajouter un objectif
router.post('/goal', auth, async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      targetValue,
      unit,
      targetDate,
      priority
    } = req.body;

    const validCategories = ['weight-loss', 'muscle-gain', 'strength', 'endurance', 'flexibility', 'health', 'other'];
    const validPriorities = ['low', 'medium', 'high'];

    if (!title || title.trim().length === 0) {
      return res.status(400).json({ message: 'Le titre de l\'objectif est requis' });
    }

    if (!validCategories.includes(category)) {
      return res.status(400).json({ message: 'Catégorie d\'objectif invalide' });
    }

    if (priority && !validPriorities.includes(priority)) {
      return res.status(400).json({ message: 'Priorité invalide' });
    }

    let progress = await Progress.findOne({ userId: req.user._id });
    if (!progress) {
      progress = new Progress({ userId: req.user._id });
    }

    const goal = {
      title: title.trim(),
      description: description || '',
      category,
      targetValue: targetValue || null,
      unit: unit || '',
      targetDate: targetDate ? new Date(targetDate) : null,
      priority: priority || 'medium'
    };

    progress.goals.push(goal);
    await progress.save();

    res.status(201).json({
      message: 'Objectif ajouté avec succès',
      goal
    });
  } catch (error) {
    console.error('Erreur lors de l\'ajout de l\'objectif:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Marquer un objectif comme complété
router.put('/goal/:goalId/complete', auth, async (req, res) => {
  try {
    const progress = await Progress.findOne({ userId: req.user._id });
    if (!progress) {
      return res.status(404).json({ message: 'Profil de progression non trouvé' });
    }

    const goal = progress.goals.id(req.params.goalId);
    if (!goal) {
      return res.status(404).json({ message: 'Objectif non trouvé' });
    }

    goal.isCompleted = true;
    goal.completedAt = new Date();
    
    await progress.save();

    res.json({
      message: 'Objectif marqué comme complété',
      goal
    });
  } catch (error) {
    console.error('Erreur lors de la completion de l\'objectif:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Obtenir les statistiques détaillées
router.get('/stats', auth, async (req, res) => {
  try {
    const { period = 'month' } = req.query; // month, week, year
    
    const progress = await Progress.findOne({ userId: req.user._id });
    if (!progress) {
      return res.status(404).json({ message: 'Profil de progression non trouvé' });
    }

    let startDate;
    const now = new Date();
    
    switch (period) {
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      default: // month
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    }

    const periodSessions = progress.workoutSessions.filter(
      session => session.completedAt >= startDate
    );

    const stats = {
      period,
      totalWorkouts: periodSessions.length,
      totalDuration: periodSessions.reduce((sum, session) => sum + session.totalDuration, 0),
      totalCalories: periodSessions.reduce((sum, session) => sum + session.caloriesBurned, 0),
      averageDuration: periodSessions.length > 0 
        ? Math.round(periodSessions.reduce((sum, session) => sum + session.totalDuration, 0) / periodSessions.length)
        : 0,
      streaks: progress.streaks,
      completedGoals: progress.goals.filter(goal => goal.isCompleted).length,
      totalGoals: progress.goals.length,
      recentMeasurements: progress.measurements
        .sort((a, b) => b.recordedAt - a.recordedAt)
        .slice(0, 5)
    };

    res.json({
      message: 'Statistiques récupérées avec succès',
      stats
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des statistiques:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Supprimer une séance d'entraînement
router.delete('/workout/:sessionId', auth, async (req, res) => {
  try {
    const progress = await Progress.findOne({ userId: req.user._id });
    if (!progress) {
      return res.status(404).json({ message: 'Profil de progression non trouvé' });
    }

    const sessionIndex = progress.workoutSessions.findIndex(
      session => session._id.toString() === req.params.sessionId
    );

    if (sessionIndex === -1) {
      return res.status(404).json({ message: 'Séance non trouvée' });
    }

    progress.workoutSessions.splice(sessionIndex, 1);
    progress.updateStatistics();
    
    await progress.save();

    res.json({ message: 'Séance supprimée avec succès' });
  } catch (error) {
    console.error('Erreur lors de la suppression de la séance:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

module.exports = router;