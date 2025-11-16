const mongoose = require('mongoose');

/**
 * Schéma pour le modèle Person
 * - name: string (obligatoire)
 * - age: number
 * - favoriteFoods: tableau de strings
 */
const personSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Le nom est obligatoire'],
        trim: true
    },
    age: {
        type: Number,
        min: [0, 'L\'âge ne peut pas être négatif'],
        max: [150, 'L\'âge ne peut pas dépasser 150']
    },
    favoriteFoods: {
        type: [String], // Tableau de strings
        default: [] // Valeur par défaut: tableau vide
    }
}, {
    timestamps: true // Ajoute automatiquement createdAt et updatedAt
});

/**
 * Modèle Person basé sur le schéma
 */
const Person = mongoose.model('Person', personSchema);

module.exports = Person;