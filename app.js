// app.js - Version corrigée
require('dotenv').config();
const mongoose = require('mongoose');

// Configuration de Mongoose
mongoose.set('strictQuery', false);

// Schéma Person
const personSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: [true, 'Le nom est obligatoire'] 
    },
    age: {
        type: Number,
        min: 0,
        max: 150
    },
    favoriteFoods: {
        type: [String],
        default: []
    }
});

const Person = mongoose.model('Person', personSchema);

async function connectDB() {
    try {
        console.log('🔗 Connexion à MongoDB...');
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 10000,
            socketTimeoutMS: 45000,
        });
        console.log('✅ Connecté à MongoDB!');
        return true;
    } catch (error) {
        console.log('❌ Erreur de connexion:', error.message);
        return false;
    }
}

async function main() {
    // Étape 1: Connexion
    const isConnected = await connectDB();
    if (!isConnected) {
        console.log('🚫 Arrêt du programme - Connexion échouée');
        return;
    }

    try {
        // Nettoyer la collection
        await Person.deleteMany({});
        console.log('🧹 Collection nettoyée');

        // 1. Créer et sauvegarder une personne
        console.log('\n📝 1. Création d\'une personne...');
        const person1 = new Person({
            name: 'Jean Dupont',
            age: 30,
            favoriteFoods: ['pizza', 'sushi']
        });
        await person1.save();
        console.log('✅ Personne créée:', person1.name);

        // 2. Créer plusieurs personnes
        console.log('\n👥 2. Création de plusieurs personnes...');
        const people = await Person.create([
            { name: 'Marie Curie', age: 35, favoriteFoods: ['salad', 'fish'] },
            { name: 'Pierre Martin', age: 25, favoriteFoods: ['burritos', 'tacos'] }
        ]);
        console.log(`✅ ${people.length} personnes supplémentaires créées`);

        // 3. Rechercher par nom
        console.log('\n🔍 3. Recherche par nom...');
        const foundPeople = await Person.find({ name: 'Marie Curie' });
        console.log(`✅ ${foundPeople.length} personne(s) trouvée(s) avec ce nom`);

        // 4. Afficher toutes les personnes
        console.log('\n📋 TOUTES LES PERSONNES DANS LA BASE:');
        const allPeople = await Person.find({});
        
        if (allPeople.length === 0) {
            console.log('❌ Aucune personne trouvée');
        } else {
            allPeople.forEach((person, index) => {
                console.log(`${index + 1}. ${person.name} (${person.age} ans)`);
                console.log(`   Aliments favoris: ${person.favoriteFoods.join(', ') || 'Aucun'}`);
            });
        }

        console.log('\n🎉 Toutes les opérations réussies!');

    } catch (error) {
        console.log('❌ Erreur lors des opérations:', error.message);
    } finally {
        // Fermer la connexion
        await mongoose.connection.close();
        console.log('🔚 Connexion MongoDB fermée');
    }
}

// Lancer l'application
main();