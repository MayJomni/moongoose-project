// Configuration de la connexion à la base de données MongoDB
const mongoose = require('mongoose');
require('dotenv').config();

/**
 * Fonction pour connecter l'application à MongoDB
 * @returns {Promise} Promise de connexion
 */
const connectDB = async () => {
    try {
        // Connexion à MongoDB avec Mongoose
        await mongoose.connect(process.env.MONGO_URI, { 
            useNewUrlParser: true, 
            useUnifiedTopology: true 
        });
        console.log('✅ Connexion à MongoDB réussie');
    } catch (error) {
        console.error('❌ Erreur de connexion à MongoDB:', error);
        process.exit(1); // Arrêt de l'application en cas d'erreur
    }
};

module.exports = connectDB;