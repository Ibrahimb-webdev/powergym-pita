const express = require('express');
const Testimonial = require('../models/Testimonial');
const { auth, adminAuth, optionalAuth } = require('../middleware/auth');
const { validateTestimonial } = require('../middleware/validation');

const router = express.Router();

// Obtenir tous les témoignages publics
router.get('/', optionalAuth, async (req, res) => {
  try {
    const {
      category,
      featured,
      page = 1,
      limit = 12,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const filter = {
      isApproved: true,
      isPublic: true
    };

    if (category) {
      filter.category = category;
    }

    if (featured === 'true') {
      filter.isFeatured = true;
    }

    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const testimonials = await Testimonial.find(filter)
      .populate('userId', 'name')
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .lean();

    // Ajouter des statistiques pour chaque témoignage
    const testimonialsWithStats = testimonials.map(testimonial => ({
      ...testimonial,
      likesCount: testimonial.likes.length,
      commentsCount: testimonial.comments.filter(c => c.isApproved).length,
      isLiked: req.user ? testimonial.likes.some(like => like.user.toString() === req.user._id.toString()) : false,
      transformationStats: testimonial.beforeStats && testimonial.afterStats ? {
        weightChange: testimonial.afterStats.weight - testimonial.beforeStats.weight,
        bodyFatChange: testimonial.afterStats.bodyFat - testimonial.beforeStats.bodyFat
      } : null
    }));

    const total = await Testimonial.countDocuments(filter);

    res.json({
      message: 'Témoignages récupérés avec succès',
      testimonials: testimonialsWithStats,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des témoignages:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Obtenir un témoignage spécifique
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const testimonial = await Testimonial.findOne({
      _id: req.params.id,
      isApproved: true,
      isPublic: true
    })
    .populate('userId', 'name')
    .populate('comments.user', 'name')
    .lean();

    if (!testimonial) {
      return res.status(404).json({ message: 'Témoignage non trouvé' });
    }

    // Filtrer les commentaires approuvés
    testimonial.comments = testimonial.comments.filter(comment => comment.isApproved);

    const testimonialWithStats = {
      ...testimonial,
      likesCount: testimonial.likes.length,
      commentsCount: testimonial.comments.length,
      isLiked: req.user ? testimonial.likes.some(like => like.user.toString() === req.user._id.toString()) : false,
      transformationStats: testimonial.beforeStats && testimonial.afterStats ? {
        weightChange: testimonial.afterStats.weight - testimonial.beforeStats.weight,
        bodyFatChange: testimonial.afterStats.bodyFat - testimonial.beforeStats.bodyFat
      } : null
    };

    res.json({
      message: 'Témoignage récupéré avec succès',
      testimonial: testimonialWithStats
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du témoignage:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Créer un nouveau témoignage
router.post('/', [auth, validateTestimonial], async (req, res) => {
  try {
    const {
      testimonial,
      achievement,
      rating,
      category,
      program,
      beforeStats,
      afterStats,
      transformationPeriod,
      tags
    } = req.body;

    const newTestimonial = new Testimonial({
      userId: req.user._id,
      name: req.user.name,
      age: req.user.profile?.age,
      program,
      testimonial,
      achievement,
      rating,
      category,
      beforeStats,
      afterStats,
      transformationPeriod,
      tags: tags || []
    });

    await newTestimonial.save();

    res.status(201).json({
      message: 'Témoignage soumis avec succès. Il sera examiné avant publication.',
      testimonial: {
        id: newTestimonial._id,
        isApproved: newTestimonial.isApproved
      }
    });
  } catch (error) {
    console.error('Erreur lors de la création du témoignage:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Liker/Unliker un témoignage
router.post('/:id/like', auth, async (req, res) => {
  try {
    const testimonial = await Testimonial.findOne({
      _id: req.params.id,
      isApproved: true,
      isPublic: true
    });

    if (!testimonial) {
      return res.status(404).json({ message: 'Témoignage non trouvé' });
    }

    await testimonial.toggleLike(req.user._id);

    const isLiked = testimonial.likes.some(like => like.user.toString() === req.user._id.toString());

    res.json({
      message: isLiked ? 'Témoignage liké' : 'Like retiré',
      isLiked,
      likesCount: testimonial.likes.length
    });
  } catch (error) {
    console.error('Erreur lors du like du témoignage:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Ajouter un commentaire à un témoignage
router.post('/:id/comment', auth, async (req, res) => {
  try {
    const { comment } = req.body;

    if (!comment || comment.trim().length === 0) {
      return res.status(400).json({ message: 'Le commentaire est requis' });
    }

    if (comment.length > 500) {
      return res.status(400).json({ message: 'Le commentaire ne peut pas dépasser 500 caractères' });
    }

    const testimonial = await Testimonial.findOne({
      _id: req.params.id,
      isApproved: true,
      isPublic: true
    });

    if (!testimonial) {
      return res.status(404).json({ message: 'Témoignage non trouvé' });
    }

    testimonial.comments.push({
      user: req.user._id,
      comment: comment.trim()
    });

    await testimonial.save();

    res.status(201).json({
      message: 'Commentaire ajouté avec succès. Il sera examiné avant publication.',
      comment: {
        user: {
          name: req.user.name
        },
        comment: comment.trim(),
        createdAt: new Date(),
        isApproved: false
      }
    });
  } catch (error) {
    console.error('Erreur lors de l\'ajout du commentaire:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Obtenir les témoignages de l'utilisateur connecté
router.get('/user/my-testimonials', auth, async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .lean();

    const testimonialsWithStats = testimonials.map(testimonial => ({
      ...testimonial,
      likesCount: testimonial.likes.length,
      commentsCount: testimonial.comments.filter(c => c.isApproved).length
    }));

    res.json({
      message: 'Vos témoignages récupérés avec succès',
      testimonials: testimonialsWithStats
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des témoignages utilisateur:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Routes d'administration

// Obtenir tous les témoignages (admin)
router.get('/admin/all', adminAuth, async (req, res) => {
  try {
    const {
      status = 'all', // all, pending, approved, rejected
      page = 1,
      limit = 20
    } = req.query;

    const filter = {};
    
    if (status === 'pending') {
      filter.isApproved = false;
    } else if (status === 'approved') {
      filter.isApproved = true;
    }

    const testimonials = await Testimonial.find(filter)
      .populate('userId', 'name email')
      .populate('approvedBy', 'name')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Testimonial.countDocuments(filter);

    const stats = {
      total: await Testimonial.countDocuments(),
      pending: await Testimonial.countDocuments({ isApproved: false }),
      approved: await Testimonial.countDocuments({ isApproved: true }),
      featured: await Testimonial.countDocuments({ isFeatured: true })
    };

    res.json({
      message: 'Témoignages récupérés avec succès',
      testimonials,
      stats,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des témoignages admin:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Approuver un témoignage (admin)
router.put('/:id/approve', adminAuth, async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    
    if (!testimonial) {
      return res.status(404).json({ message: 'Témoignage non trouvé' });
    }

    await testimonial.approve(req.user._id);

    res.json({
      message: 'Témoignage approuvé avec succès',
      testimonial: {
        id: testimonial._id,
        isApproved: testimonial.isApproved,
        approvedAt: testimonial.approvedAt
      }
    });
  } catch (error) {
    console.error('Erreur lors de l\'approbation du témoignage:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Mettre en vedette un témoignage (admin)
router.put('/:id/feature', adminAuth, async (req, res) => {
  try {
    const { featured } = req.body;
    
    const testimonial = await Testimonial.findByIdAndUpdate(
      req.params.id,
      { isFeatured: featured === true },
      { new: true }
    );

    if (!testimonial) {
      return res.status(404).json({ message: 'Témoignage non trouvé' });
    }

    res.json({
      message: `Témoignage ${featured ? 'mis en vedette' : 'retiré de la vedette'} avec succès`,
      testimonial: {
        id: testimonial._id,
        isFeatured: testimonial.isFeatured
      }
    });
  } catch (error) {
    console.error('Erreur lors de la mise en vedette:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Supprimer un témoignage (admin)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    
    if (!testimonial) {
      return res.status(404).json({ message: 'Témoignage non trouvé' });
    }

    res.json({ message: 'Témoignage supprimé avec succès' });
  } catch (error) {
    console.error('Erreur lors de la suppression du témoignage:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

module.exports = router;