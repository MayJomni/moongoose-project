// app-complet.js - PROJET COMPLET AVEC TOUTES LES INSTRUCTIONS
require('dotenv').config();
const mongoose = require('mongoose');

// Configuration de Mongoose
mongoose.set('strictQuery', false);

/**
 * Étape 1: Schéma Person avec validation
 * Prototype: name (string, obligatoire), age (number), favoriteFoods (array de strings)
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
        type: [String],
        default: []
    }
}, {
    timestamps: true // Ajoute createdAt et updatedAt automatiquement
});

// Création du modèle Person
const Person = mongoose.model('Person', personSchema);

/**
 * Fonction de connexion à la base de données
 */
async function connectDB() {
    try {
        console.log('🔗 Connexion à MongoDB Atlas...');
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 10000,
        });
        console.log('✅ Connecté à MongoDB avec succès!');
        return true;
    } catch (error) {
        console.log('❌ Erreur de connexion:', error.message);
        return false;
    }
}

/**
 * Étape 2: Créer et enregistrer un enregistrement de modèle
 */
async function createAndSavePerson() {
    console.log('\n📝 ÉTAPE 2: Création et sauvegarde d\'une personne');
    
    // Création d'une instance avec le constructeur Person
    const person = new Person({
        name: 'Alice Martin',
        age: 28,
        favoriteFoods: ['pasta', 'ice cream', 'sushi']
    });
    
    // Sauvegarde avec async/await (au lieu du callback)
    const savedPerson = await person.save();
    console.log('✅ Personne créée et sauvegardée:', savedPerson.name);
    return savedPerson;
}

/**
 * Étape 3: Créer plusieurs enregistrements avec Model.create()
 */
async function createManyPeople() {
    console.log('\n👥 ÉTAPE 3: Création de plusieurs personnes avec Model.create()');
    
    const arrayOfPeople = [
        { name: 'Bob Wilson', age: 32, favoriteFoods: ['burger', 'fries'] },
        { name: 'Charlie Brown', age: 45, favoriteFoods: ['burritos', 'tacos', 'pizza'] },
        { name: 'Diana Prince', age: 30, favoriteFoods: ['salad', 'smoothie', 'burritos'] },
        { name: 'Mary Johnson', age: 29, favoriteFoods: ['sushi', 'rice'] },
        { name: 'Mary Smith', age: 35, favoriteFoods: ['pasta', 'wine'] }
    ];
    
    const createdPeople = await Person.create(arrayOfPeople);
    console.log(`✅ ${createdPeople.length} personnes créées avec Model.create()`);
    return createdPeople;
}

/**
 * Étape 4: Utiliser model.find() pour rechercher par nom
 */
async function findPeopleByName() {
    console.log('\n🔍 ÉTAPE 4: Recherche avec Model.find() - Personnes nommées "Mary"');
    
    const people = await Person.find({ name: /Mary/ }); // Recherche avec regex
    console.log(`✅ ${people.length} personne(s) trouvée(s) avec "Mary" dans le nom:`);
    people.forEach(person => {
        console.log(`   - ${person.name}, ${person.age} ans`);
    });
    return people;
}

/**
 * Étape 5: Utiliser model.findOne() pour trouver une personne par aliment favori
 */
async function findOnePersonByFood() {
    console.log('\n🍕 ÉTAPE 5: Recherche avec Model.findOne() - Personne qui aime les "burritos"');
    
    const person = await Person.findOne({ favoriteFoods: 'burritos' });
    if (person) {
        console.log(`✅ Personne trouvée: ${person.name}, Aliments: ${person.favoriteFoods.join(', ')}`);
    } else {
        console.log('❌ Aucune personne trouvée qui aime les burritos');
    }
    return person;
}

/**
 * Étape 6: Utiliser model.findById() pour rechercher par _id
 */
async function findPersonById(personId) {
    console.log('\n🆔 ÉTAPE 6: Recherche avec Model.findById()');
    
    const person = await Person.findById(personId);
    if (person) {
        console.log(`✅ Personne trouvée par ID: ${person.name}`);
    } else {
        console.log('❌ Personne non trouvée avec cet ID');
    }
    return person;
}

/**
 * Étape 7: Mise à jour classique - Rechercher, Modifier, Sauvegarder
 */
async function updatePersonAddFood() {
    console.log('\n🔄 ÉTAPE 7: Mise à jour classique (Find, Modify, Save)');
    
    // Trouver une personne par nom
    const person = await Person.findOne({ name: 'Bob Wilson' });
    
    if (person) {
        // Ajouter "hamburger" aux aliments favoris
        person.favoriteFoods.push('hamburger');
        
        // Marquer le champ comme modifié (important pour les tableaux)
        person.markModified('favoriteFoods');
        
        // Sauvegarder les modifications
        await person.save();
        console.log(`✅ ${person.name} mis à jour. Nouveaux aliments: ${person.favoriteFoods.join(', ')}`);
        return person;
    } else {
        console.log('❌ Personne non trouvée pour la mise à jour');
        return null;
    }
}

/**
 * Étape 8: Mise à jour avec model.findOneAndUpdate()
 */
async function updatePersonAge() {
    console.log('\n🎯 ÉTAPE 8: Mise à jour avec Model.findOneAndUpdate()');
    
    const personName = 'Charlie Brown';
    const updatedPerson = await Person.findOneAndUpdate(
        { name: personName }, // Condition de recherche
        { $set: { age: 20 } }, // Données à mettre à jour
        { new: true } // Retourner le document modifié
    );
    
    if (updatedPerson) {
        console.log(`✅ ${personName} - Âge mis à jour à: ${updatedPerson.age} ans`);
    } else {
        console.log(`❌ ${personName} non trouvé pour la mise à jour`);
    }
    return updatedPerson;
}

/**
 * Étape 9: Supprimer un document avec model.findByIdAndRemove()
 */
async function removePersonById(personId) {
    console.log('\n🗑️ ÉTAPE 9: Suppression avec Model.findByIdAndRemove()');
    
    const removedPerson = await Person.findByIdAndRemove(personId);
    
    if (removedPerson) {
        console.log(`✅ Personne supprimée: ${removedPerson.name}`);
    } else {
        console.log('❌ Personne non trouvée pour la suppression');
    }
    return removedPerson;
}

/**
 * Étape 10: Supprimer plusieurs documents avec model.deleteMany()
 */
async function removeManyPeople() {
    console.log('\n🧹 ÉTAPE 10: Suppression multiple avec Model.deleteMany()');
    
    const result = await Person.deleteMany({ name: /Mary/ });
    
    console.log(`✅ ${result.deletedCount} personne(s) nommée(s) "Mary" supprimée(s)`);
    return result;
}

/**
 * Étape 11: Recherche avancée avec chaînage de méthodes
 */
async function chainSearchQuery() {
    console.log('\n🔎 ÉTAPE 11: Recherche avancée avec chaînage');
    
    const data = await Person
        .find({ favoriteFoods: 'burritos' }) // Trouver les amateurs de burritos
        .sort({ name: 1 }) // Trier par nom croissant (A-Z)
        .limit(2) // Limiter à 2 résultats
        .select('-age -createdAt -updatedAt -__v') // Exclure certains champs
        .exec(); // Exécuter la requête
    
    console.log('✅ Résultats de la recherche avancée (amateurs de burritos, triés par nom, limité à 2):');
    
    if (data.length === 0) {
        console.log('   Aucun résultat trouvé');
    } else {
        data.forEach((person, index) => {
            console.log(`   ${index + 1}. ${person.name}`);
            console.log(`      Aliments favoris: ${person.favoriteFoods.join(', ')}`);
        });
    }
    
    return data;
}

/**
 * Fonction pour afficher toutes les personnes (debug)
 */
async function displayAllPeople() {
    console.log('\n📊 ÉTAT ACTUEL DE LA BASE DE DONNÉES:');
    
    const allPeople = await Person.find({});
    
    if (allPeople.length === 0) {
        console.log('   Aucune personne dans la base de données');
    } else {
        console.log(`   ${allPeople.length} personne(s) au total:`);
        allPeople.forEach((person, index) => {
            console.log(`   ${index + 1}. ${person.name} (${person.age} ans)`);
            console.log(`      Aliments: ${person.favoriteFoods.join(', ') || 'Aucun'}`);
        });
    }
}

/**
 * Fonction principale
 */
async function main() {
    console.log('🚀 DÉMARRAGE DU PROJET MONGOOSE COMPLET');
    console.log('='.repeat(50));
    
    // Connexion à la base de données
    const isConnected = await connectDB();
    if (!isConnected) return;
    
    try {
        // Nettoyer la base de données au début
        await Person.deleteMany({});
        console.log('\n🧹 Base de données nettoyée pour commencer');
        
        // Exécution de toutes les étapes
        const savedPerson = await createAndSavePerson();           // Étape 2
        await createManyPeople();                                  // Étape 3
        await findPeopleByName();                                  // Étape 4
        const foodPerson = await findOnePersonByFood();           // Étape 5
        await findPersonById(savedPerson._id);                    // Étape 6
        await updatePersonAddFood();                              // Étape 7
        await updatePersonAge();                                  // Étape 8
        
        if (foodPerson) {
            await removePersonById(foodPerson._id);               // Étape 9
        }
        
        await removeManyPeople();                                 // Étape 10
        await chainSearchQuery();                                 // Étape 11
        
        // Affichage final
        await displayAllPeople();
        
        console.log('\n🎉 TOUTES LES ÉTAPES ONT ÉTÉ EXÉCUTÉES AVEC SUCCÈS!');
        console.log('='.repeat(50));
        
    } catch (error) {
        console.log('❌ Erreur lors de l\'exécution:', error.message);
    } finally {
        // Fermeture de la connexion
        await mongoose.connection.close();
        console.log('🔚 Connexion à MongoDB fermée');
    }
}

// Lancement de l'application
main();