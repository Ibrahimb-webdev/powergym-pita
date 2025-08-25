# Power Gym Pita - Plateforme Fitness Complète

Une plateforme moderne de fitness combinant salle de sport physique et services en ligne, développée pour Power Gym Pita en Guinée.

## 🚀 Fonctionnalités

### Frontend (React + TypeScript)
- **Interface moderne et responsive** avec Tailwind CSS
- **Authentification sécurisée** avec gestion des sessions
- **Galerie d'images motivantes** sans doublons
- **Test de motivation interactif** avec résultats personnalisés
- **Programmes d'entraînement** (musculation, cardio, yoga)
- **Espace membre** avec suivi de progression
- **Témoignages** de membres inspirants
- **Formulaire de contact** complet

### Backend (Node.js + Express + MongoDB)
- **API RESTful complète** avec validation des données
- **Authentification JWT** sécurisée
- **Base de données MongoDB** avec Mongoose
- **Gestion des utilisateurs** et profils
- **Système de programmes** d'entraînement
- **Suivi de progression** détaillé
- **Tests de motivation** avec algorithme de scoring
- **Gestion des témoignages** avec modération
- **Système de contact** avec administration
- **Sécurité renforcée** (helmet, rate limiting, validation)

## 🛠️ Technologies Utilisées

### Frontend
- React 18 avec TypeScript
- Tailwind CSS pour le styling
- React Router pour la navigation
- Lucide React pour les icônes
- Vite comme bundler

### Backend
- Node.js avec Express.js
- MongoDB avec Mongoose ODM
- JWT pour l'authentification
- bcryptjs pour le hachage des mots de passe
- Express Validator pour la validation
- Helmet pour la sécurité
- CORS pour les requêtes cross-origin
- Rate limiting pour la protection DDoS

## 📦 Installation

### Prérequis
- Node.js (version 16 ou supérieure)
- MongoDB (local ou cloud)
- npm ou yarn

### Installation du Frontend
```bash
# Cloner le repository
git clone [url-du-repo]
cd power-gym-pita

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

### Installation du Backend
```bash
# Aller dans le dossier server
cd server

# Installer les dépendances backend
npm install

# Copier le fichier d'environnement
cp ../.env.example .env

# Modifier les variables d'environnement dans .env
# Notamment MONGODB_URI et JWT_SECRET

# Initialiser la base de données avec des données de test
npm run seed

# Démarrer le serveur backend
npm run dev
```

### Démarrage complet (Frontend + Backend)
```bash
# Depuis la racine du projet
npm run dev:full
```

## 🔧 Configuration

### Variables d'environnement (.env)
```env
MONGODB_URI=mongodb://localhost:27017/powergympita
JWT_SECRET=votre-cle-secrete-tres-forte
FRONTEND_URL=http://localhost:5173
PORT=3001
NODE_ENV=development
```

### Comptes de test
Après avoir exécuté `npm run seed` dans le dossier server :

- **Admin** : admin@powergympita.com / admin123
- **Demo** : test@powergym.com / password (compte frontend)
- **Utilisateurs test** : aminata@test.com, ibrahima@test.com, fatoumata@test.com / password123

## 📚 Structure du Projet

```
power-gym-pita/
├── src/                          # Frontend React
│   ├── components/              # Composants réutilisables
│   ├── contexts/               # Contextes React (Auth, etc.)
│   ├── pages/                  # Pages de l'application
│   └── index.css              # Styles globaux
├── server/                     # Backend Node.js
│   ├── models/                # Modèles MongoDB
│   ├── routes/                # Routes API
│   ├── middleware/            # Middlewares Express
│   ├── scripts/               # Scripts utilitaires
│   └── app.js                 # Point d'entrée du serveur
└── README.md
```

## 🔐 Sécurité

- **Authentification JWT** avec expiration
- **Hachage des mots de passe** avec bcrypt (12 rounds)
- **Validation des données** côté serveur
- **Protection CORS** configurée
- **Rate limiting** pour éviter les abus
- **Helmet** pour les headers de sécurité
- **Validation des entrées** avec express-validator

## 📱 Responsive Design

L'application est entièrement responsive et optimisée pour :
- 📱 Mobile (320px+)
- 📱 Tablette (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large screens (1440px+)

## 🎨 Design System

### Couleurs principales
- **Rouge** : #DC2626 (boutons, accents)
- **Noir** : #000000 (texte, headers)
- **Jaune** : #EAB308 (highlights, CTA secondaires)
- **Gris** : Nuances pour les backgrounds et textes

### Animations
- Transitions fluides sur les interactions
- Effets de hover subtils
- Animations de chargement
- Micro-interactions engageantes

## 🚀 Déploiement

### Frontend (Netlify/Vercel)
```bash
npm run build
# Déployer le dossier dist/
```

### Backend (Heroku/Railway/DigitalOcean)
```bash
cd server
# Configurer les variables d'environnement
# Déployer selon la plateforme choisie
```

## 📊 Fonctionnalités Avancées

### Test de Motivation
- Algorithme de scoring sur 25 points
- 4 niveaux de motivation
- Recommandations personnalisées
- Historique des tests

### Suivi de Progression
- Séances d'entraînement détaillées
- Mesures corporelles
- Objectifs personnalisés
- Statistiques et graphiques
- Système de streaks

### Gestion des Programmes
- Programmes par catégorie et niveau
- Exercices détaillés avec instructions
- Système d'inscription
- Évaluations et commentaires

### Administration
- Dashboard admin complet
- Modération des témoignages
- Gestion des contacts
- Statistiques détaillées

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 License

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question ou support :
- Email : contact@powergympita.com
- GitHub Issues : [Créer un issue](https://github.com/votre-repo/issues)

## 🙏 Remerciements

- Images fournies par [Pexels](https://pexels.com)
- Icônes par [Lucide](https://lucide.dev)
- Inspiration design des meilleures plateformes fitness

---

**Power Gym Pita** - Transformez votre vie avec nos programmes d'entraînement innovants ! 💪