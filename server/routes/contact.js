const express = require('express');
const Contact = require('../models/Contact');
const { validateContact } = require('../middleware/validation');
const { auth, adminAuth, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Soumettre un message de contact
router.post('/', [optionalAuth, validateContact], async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      subject,
      message,
      preferredContact
    } = req.body;

    const contact = new Contact({
      name,
      email,
      phone,
      subject,
      message,
      preferredContact,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    await contact.save();

    // Ici vous pourriez ajouter l'envoi d'email de notification
    // await sendNotificationEmail(contact);

    res.status(201).json({
      message: 'Message envoyé avec succès',
      contactId: contact._id
    });
  } catch (error) {
    console.error('Erreur lors de l\'envoi du message:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Obtenir tous les messages (admin seulement)
router.get('/', adminAuth, async (req, res) => {
  try {
    const {
      status,
      subject,
      priority,
      page = 1,
      limit = 20,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const filter = {};
    
    if (status) filter.status = status;
    if (subject) filter.subject = subject;
    if (priority) filter.priority = priority;

    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const contacts = await Contact.find(filter)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('assignedTo', 'name email')
      .populate('response.respondedBy', 'name email');

    const total = await Contact.countDocuments(filter);

    // Statistiques rapides
    const stats = {
      total: await Contact.countDocuments(),
      nouveau: await Contact.countDocuments({ status: 'nouveau' }),
      enCours: await Contact.countDocuments({ status: 'en-cours' }),
      resolu: await Contact.countDocuments({ status: 'resolu' }),
      nonLus: await Contact.countDocuments({ isRead: false })
    };

    res.json({
      message: 'Messages récupérés avec succès',
      contacts,
      stats,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des messages:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Obtenir un message spécifique (admin seulement)
router.get('/:id', adminAuth, async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id)
      .populate('assignedTo', 'name email')
      .populate('response.respondedBy', 'name email');

    if (!contact) {
      return res.status(404).json({ message: 'Message non trouvé' });
    }

    // Marquer comme lu si ce n'est pas déjà fait
    if (!contact.isRead) {
      await contact.markAsRead(req.user._id);
    }

    res.json({
      message: 'Message récupéré avec succès',
      contact
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du message:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Mettre à jour le statut d'un message (admin seulement)
router.put('/:id/status', adminAuth, async (req, res) => {
  try {
    const { status, priority, assignedTo } = req.body;

    const validStatuses = ['nouveau', 'en-cours', 'resolu', 'ferme'];
    const validPriorities = ['basse', 'normale', 'haute', 'urgente'];

    const updateData = {};
    
    if (status && validStatuses.includes(status)) {
      updateData.status = status;
    }
    
    if (priority && validPriorities.includes(priority)) {
      updateData.priority = priority;
    }
    
    if (assignedTo) {
      updateData.assignedTo = assignedTo;
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).populate('assignedTo', 'name email');

    if (!contact) {
      return res.status(404).json({ message: 'Message non trouvé' });
    }

    res.json({
      message: 'Statut mis à jour avec succès',
      contact
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du statut:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Répondre à un message (admin seulement)
router.post('/:id/respond', adminAuth, async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ message: 'Le message de réponse est requis' });
    }

    if (message.length > 2000) {
      return res.status(400).json({ message: 'Le message ne peut pas dépasser 2000 caractères' });
    }

    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: 'Message non trouvé' });
    }

    await contact.addResponse(message.trim(), req.user._id);

    // Ici vous pourriez ajouter l'envoi d'email de réponse
    // await sendResponseEmail(contact, message);

    const updatedContact = await Contact.findById(req.params.id)
      .populate('response.respondedBy', 'name email');

    res.json({
      message: 'Réponse envoyée avec succès',
      contact: updatedContact
    });
  } catch (error) {
    console.error('Erreur lors de l\'envoi de la réponse:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Supprimer un message (admin seulement)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    
    if (!contact) {
      return res.status(404).json({ message: 'Message non trouvé' });
    }

    res.json({ message: 'Message supprimé avec succès' });
  } catch (error) {
    console.error('Erreur lors de la suppression du message:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Marquer plusieurs messages comme lus (admin seulement)
router.put('/bulk/mark-read', adminAuth, async (req, res) => {
  try {
    const { messageIds } = req.body;

    if (!Array.isArray(messageIds) || messageIds.length === 0) {
      return res.status(400).json({ message: 'Liste d\'IDs de messages requise' });
    }

    const result = await Contact.updateMany(
      { _id: { $in: messageIds }, isRead: false },
      {
        $set: {
          isRead: true,
          readAt: new Date(),
          readBy: req.user._id
        }
      }
    );

    res.json({
      message: `${result.modifiedCount} messages marqués comme lus`,
      modifiedCount: result.modifiedCount
    });
  } catch (error) {
    console.error('Erreur lors du marquage en lot:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Obtenir les statistiques des messages par période (admin seulement)
router.get('/admin/analytics', adminAuth, async (req, res) => {
  try {
    const { period = 'month' } = req.query;
    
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

    const analytics = await Contact.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            subject: '$subject',
            status: '$status'
          },
          count: { $sum: 1 }
        }
      },
      {
        $group: {
          _id: '$_id.subject',
          statuses: {
            $push: {
              status: '$_id.status',
              count: '$count'
            }
          },
          total: { $sum: '$count' }
        }
      },
      {
        $sort: { total: -1 }
      }
    ]);

    const responseTimeStats = await Contact.aggregate([
      {
        $match: {
          'response.respondedAt': { $exists: true },
          createdAt: { $gte: startDate }
        }
      },
      {
        $project: {
          responseTime: {
            $divide: [
              { $subtract: ['$response.respondedAt', '$createdAt'] },
              1000 * 60 * 60 // Convertir en heures
            ]
          }
        }
      },
      {
        $group: {
          _id: null,
          averageResponseTime: { $avg: '$responseTime' },
          minResponseTime: { $min: '$responseTime' },
          maxResponseTime: { $max: '$responseTime' }
        }
      }
    ]);

    res.json({
      message: 'Analytiques récupérées avec succès',
      analytics: {
        period,
        subjectBreakdown: analytics,
        responseTime: responseTimeStats[0] || {
          averageResponseTime: 0,
          minResponseTime: 0,
          maxResponseTime: 0
        }
      }
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des analytiques:', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

module.exports = router;