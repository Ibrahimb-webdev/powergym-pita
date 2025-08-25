const express = require('express');
const Program = require('../models/Program');
const { auth, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Obtenir tous les programmes (publique)
router.get('/', optionalAuth, async (req, res) => {
  try {
    const { category, level, page = 1, limit = 12, search } = req.query;
    
    const filter = { isActive: true };
    
    if (category && category !== 'all') {
      filter.category = category;
    }
    
    if (level) {
      filter.level = level;
    }
    
    if (search) {
      filter.$text = { $search: search };
    }

    const programs = await Program.find(filter)
      .populate('createdBy', 'name')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .lean();

    // Ajouter la note moyenne à chaque programme
    const programsWithRatings = programs.map(program => ({
      ...program,
      averageRating: program.ratings.length > 0 
        ? Math.round((program.ratings.reduce((sum, r) => sum + r.rating, 0) / program.ratings.length) * 10) / 10
        : 0,
      ratingsCount: program.ratings.length,
      enrolledCount: program.enrolledUsers.length
    }));

    const total = await Program.countDocuments(filter);

    res.json({
      message: 'Programmes récupérés avec succès',
      programs: programsWithRatings,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des programmes:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Obtenir un programme spécifique
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const program = await Program.findById(req.params.id)
      .populate('createdBy', 'name')
      .populate('ratings.user', 'name')
      .lean();

    if (!program) {
      return res.status(404).json({ message: 'Programme non trouvé' });
    }

    if (!program.isActive) {
      return res.status(404).json({ message: 'Programme non disponible' });
    }

    // Ajouter des informations supplémentaires
    const programWithDetails = {
      ...program,
      averageRating: program.ratings.length > 0 
        ? Math.round((program.ratings.reduce((sum, r) => sum + r.rating, 0) / program.ratings.length) * 10) / 10
        : 0,
      ratingsCount: program.ratings.length,
      enrolledCount: program.enrolledUsers.length,
      isEnrolled: req.user ? program.enrolledUsers.some(e => e.user.toString() === req.user._id.toString()) : false
    };

    res.json({
      message: 'Programme récupéré avec succès',
      program: programWithDetails
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du programme:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// S'inscrire à un programme
router.post('/:id/enroll', auth, async (req, res) => {
  try {
    const program = await Program.findById(req.params.id);
    
    if (!program) {
      return res.status(404).json({ message: 'Programme non trouvé' });
    }

    if (!program.isActive) {
      return res.status(400).json({ message: 'Programme non disponible' });
    }

    // Vérifier si l'utilisateur est déjà inscrit
    const isAlreadyEnrolled = program.enrolledUsers.some(
      enrollment => enrollment.user.toString() === req.user._id.toString()
    );

    if (isAlreadyEnrolled) {
      return res.status(400).json({ message: 'Vous êtes déjà inscrit à ce programme' });
    }

    // Ajouter l'utilisateur au programme
    program.enrolledUsers.push({
      user: req.user._id,
      enrolledAt: new Date()
    });

    await program.save();

    res.json({
      message: 'Inscription au programme réussie',
      program: {
        id: program._id,
        title: program.title,
        enrolledAt: new Date()
      }
    });
  } catch (error) {
    console.error('Erreur lors de l\'inscription au programme:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Se désinscrire d'un programme
router.delete('/:id/enroll', auth, async (req, res) => {
  try {
    const program = await Program.findById(req.params.id);
    
    if (!program) {
      return res.status(404).json({ message: 'Programme non trouvé' });
    }

    // Retirer l'utilisateur du programme
    program.enrolledUsers = program.enrolledUsers.filter(
      enrollment => enrollment.user.toString() !== req.user._id.toString()
    );

    await program.save();

    res.json({ message: 'Désinscription du programme réussie' });
  } catch (error) {
    console.error('Erreur lors de la désinscription du programme:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Noter un programme
router.post('/:id/rate', auth, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'La note doit être entre 1 et 5' });
    }

    const program = await Program.findById(req.params.id);
    
    if (!program) {
      return res.status(404).json({ message: 'Programme non trouvé' });
    }

    // Vérifier si l'utilisateur est inscrit au programme
    const isEnrolled = program.enrolledUsers.some(
      enrollment => enrollment.user.toString() === req.user._id.toString()
    );

    if (!isEnrolled) {
      return res.status(400).json({ message: 'Vous devez être inscrit au programme pour le noter' });
    }

    // Vérifier si l'utilisateur a déjà noté ce programme
    const existingRatingIndex = program.ratings.findIndex(
      r => r.user.toString() === req.user._id.toString()
    );

    if (existingRatingIndex !== -1) {
      // Mettre à jour la note existante
      program.ratings[existingRatingIndex].rating = rating;
      program.ratings[existingRatingIndex].comment = comment || '';
    } else {
      // Ajouter une nouvelle note
      program.ratings.push({
        user: req.user._id,
        rating,
        comment: comment || ''
      });
    }

    await program.save();

    res.json({
      message: 'Note ajoutée avec succès',
      averageRating: program.getAverageRating()
    });
  } catch (error) {
    console.error('Erreur lors de l\'ajout de la note:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Obtenir les programmes de l'utilisateur
router.get('/user/enrolled', auth, async (req, res) => {
  try {
    const programs = await Program.find({
      'enrolledUsers.user': req.user._id,
      isActive: true
    })
    .populate('createdBy', 'name')
    .lean();

    const userPrograms = programs.map(program => {
      const enrollment = program.enrolledUsers.find(
        e => e.user.toString() === req.user._id.toString()
      );
      
      return {
        ...program,
        enrolledAt: enrollment.enrolledAt,
        completedSessions: enrollment.completedSessions,
        isCompleted: enrollment.isCompleted,
        averageRating: program.ratings.length > 0 
          ? Math.round((program.ratings.reduce((sum, r) => sum + r.rating, 0) / program.ratings.length) * 10) / 10
          : 0
      };
    });

    res.json({
      message: 'Programmes de l\'utilisateur récupérés avec succès',
      programs: userPrograms
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des programmes utilisateur:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

module.exports = router;