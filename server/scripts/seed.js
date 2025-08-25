const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Program = require('../models/Program');
const Testimonial = require('../models/Testimonial');

const seedData = async () => {
  try {
    // Connexion à la base de données
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/powergympita');
    console.log('✅ Connecté à MongoDB pour le seeding');

    // Nettoyer les données existantes
    await User.deleteMany({});
    await Program.deleteMany({});
    await Testimonial.deleteMany({});
    console.log('🧹 Données existantes supprimées');

    // Créer un utilisateur admin
    const adminPassword = await bcrypt.hash('admin123', 12);
    const admin = await User.create({
      name: 'Administrateur Power Gym',
      email: 'admin@powergympita.com',
      password: adminPassword,
      fitnessLevel: 'advanced',
      membershipType: 'elite',
      profile: {
        age: 30,
        weight: 75,
        height: 180
      }
    });

    // Créer des utilisateurs de test
    const testUsers = await User.create([
      {
        name: 'Aminata Diallo',
        email: 'aminata@test.com',
        password: await bcrypt.hash('password123', 12),
        fitnessLevel: 'intermediate',
        profile: { age: 28, weight: 65, height: 165 }
      },
      {
        name: 'Ibrahima Sow',
        email: 'ibrahima@test.com',
        password: await bcrypt.hash('password123', 12),
        fitnessLevel: 'advanced',
        profile: { age: 35, weight: 80, height: 175 }
      },
      {
        name: 'Fatoumata Bah',
        email: 'fatoumata@test.com',
        password: await bcrypt.hash('password123', 12),
        fitnessLevel: 'beginner',
        profile: { age: 42, weight: 70, height: 160 }
      }
    ]);

    console.log('👥 Utilisateurs créés');

    // Créer des programmes d'entraînement
    const programs = await Program.create([
      {
        title: "Musculation Débutant",
        description: "Programme parfait pour débuter en musculation avec des exercices de base et un accompagnement personnalisé.",
        category: "musculation",
        level: "beginner",
        duration: 8,
        sessionsPerWeek: 3,
        sessionDuration: 60,
        price: 15000,
        currency: "GNF",
        goals: ["muscle-gain", "strength"],
        features: ["3 séances/semaine", "Coaching personnalisé", "Suivi nutritionnel", "Accès salle libre"],
        requirements: ["Aucune expérience requise", "Motivation et régularité"],
        imageUrl: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg",
        createdBy: admin._id,
        exercises: [
          {
            name: "Squat",
            description: "Exercice fondamental pour les jambes et les fessiers",
            duration: 15,
            sets: 3,
            reps: "8-12",
            restTime: 90,
            difficulty: "medium",
            equipment: ["Barre", "Poids"],
            muscleGroups: ["legs"]
          },
          {
            name: "Développé couché",
            description: "Exercice de base pour les pectoraux",
            duration: 15,
            sets: 3,
            reps: "8-10",
            restTime: 120,
            difficulty: "medium",
            equipment: ["Banc", "Barre", "Poids"],
            muscleGroups: ["chest"]
          }
        ]
      },
      {
        title: "Cardio Intensif",
        description: "Améliorez votre endurance et brûlez les calories avec nos séances cardio dynamiques et motivantes.",
        category: "cardio",
        level: "intermediate",
        duration: 6,
        sessionsPerWeek: 4,
        sessionDuration: 45,
        price: 12000,
        currency: "GNF",
        goals: ["weight-loss", "endurance"],
        features: ["4 séances/semaine", "Cours collectifs", "Musique énergisante", "Suivi des performances"],
        requirements: ["Condition physique de base", "Pas de problèmes cardiaques"],
        imageUrl: "https://images.pexels.com/photos/3076509/pexels-photo-3076509.jpeg",
        createdBy: admin._id,
        exercises: [
          {
            name: "Course sur tapis",
            description: "Course d'endurance sur tapis roulant",
            duration: 20,
            sets: 1,
            reps: "20 minutes",
            restTime: 0,
            difficulty: "medium",
            equipment: ["Tapis de course"],
            muscleGroups: ["cardio"]
          }
        ]
      },
      {
        title: "Yoga & Relaxation",
        description: "Trouvez l'équilibre entre corps et esprit avec nos cours de yoga adaptés à tous les niveaux.",
        category: "yoga",
        level: "beginner",
        duration: 12,
        sessionsPerWeek: 2,
        sessionDuration: 60,
        price: 10000,
        currency: "GNF",
        goals: ["flexibility", "health"],
        features: ["Sessions matin/soir", "Méditation guidée", "Matériel fourni", "Ambiance apaisante"],
        requirements: ["Aucune expérience requise", "Tenue confortable"],
        imageUrl: "https://images.pexels.com/photos/3822864/pexels-photo-3822864.jpeg",
        createdBy: admin._id,
        exercises: [
          {
            name: "Salutation au soleil",
            description: "Séquence de yoga classique pour échauffer le corps",
            duration: 10,
            sets: 3,
            reps: "5 cycles",
            restTime: 30,
            difficulty: "easy",
            equipment: ["Tapis de yoga"],
            muscleGroups: ["full-body"]
          }
        ]
      }
    ]);

    console.log('🏋️ Programmes créés');

    // Créer des témoignages
    await Testimonial.create([
      {
        userId: testUsers[0]._id,
        name: testUsers[0].name,
        age: 28,
        program: "Programme Cardio Intensif",
        testimonial: "Power Gym Pita a complètement transformé ma vie ! J'ai perdu 15kg en 6 mois et je n'ai jamais été aussi en forme. L'équipe est fantastique et très motivante.",
        achievement: "Perte de 15kg en 6 mois",
        rating: 5,
        category: "weight-loss",
        isApproved: true,
        approvedBy: admin._id,
        approvedAt: new Date(),
        beforeStats: { weight: 80, bodyFat: 30 },
        afterStats: { weight: 65, bodyFat: 20 },
        transformationPeriod: 6
      },
      {
        userId: testUsers[1]._id,
        name: testUsers[1].name,
        age: 35,
        program: "Force & Puissance",
        testimonial: "En tant que père de famille, je n'avais pas beaucoup de temps. Mais avec Power Gym Pita et leurs programmes en ligne, j'ai pu reprendre le sport et gagner en force.",
        achievement: "Gain de 20kg au développé couché",
        rating: 5,
        category: "strength",
        isApproved: true,
        approvedBy: admin._id,
        approvedAt: new Date(),
        transformationPeriod: 4
      },
      {
        userId: testUsers[2]._id,
        name: testUsers[2].name,
        age: 42,
        program: "Yoga & Relaxation",
        testimonial: "À 42 ans, je pensais qu'il était trop tard pour commencer le sport. Power Gym m'a prouvé le contraire ! Je me sens plus jeune et plus énergique que jamais.",
        achievement: "Amélioration de la flexibilité de 60%",
        rating: 5,
        category: "flexibility",
        isApproved: true,
        approvedBy: admin._id,
        approvedAt: new Date(),
        transformationPeriod: 3
      }
    ]);

    console.log('💬 Témoignages créés');

    console.log('\n🎉 Seeding terminé avec succès !');
    console.log('\n📋 Comptes créés :');
    console.log('Admin: admin@powergympita.com / admin123');
    console.log('Test: test@powergym.com / password (compte de démo du frontend)');
    console.log('Utilisateurs test: aminata@test.com, ibrahima@test.com, fatoumata@test.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors du seeding:', error);
    process.exit(1);
  }
};

seedData();