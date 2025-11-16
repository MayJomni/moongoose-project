// test-connection.js
require('dotenv').config();
const mongoose = require('mongoose');

console.log('🔍 Debug de la connexion MongoDB');
console.log('URI length:', process.env.MONGO_URI ? process.env.MONGO_URI.length : 'UNDEFINED');

// Afficher les premiers et derniers caractères de l'URI (sans le mot de passe)
if (process.env.MONGO_URI) {
    const uri = process.env.MONGO_URI;
    console.log('URI starts with:', uri.substring(0, 20) + '...');
    console.log('URI ends with:', '...' + uri.substring(uri.length - 20));
}

async function testConnection() {
    try {
        console.log('\n🔄 Tentative de connexion...');
        
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 5000, // 5 secondes timeout
            socketTimeoutMS: 45000, // 45 secondes
        });
        
        console.log('✅ Connexion réussie!');
        
        // Tester une opération simple
        const Person = mongoose.model('Person', new mongoose.Schema({ name: String }));
        await Person.create({ name: 'Test' });
        console.log('✅ Opération DB réussie!');
        
        await mongoose.connection.close();
        console.log('🔚 Connexion fermée');
        
    } catch (error) {
        console.log('❌ Erreur détaillée:');
        console.log('Message:', error.message);
        console.log('Name:', error.name);
        
        if (error.name === 'MongoServerSelectionError') {
            console.log('🔧 Solutions possibles:');
            console.log('1. Vérifiez votre URI MongoDB Atlas');
            console.log('2. Vérifiez votre connexion internet');
            console.log('3. Vérifiez que votre IP est whitelistée dans MongoDB Atlas');
        }
    }
}

testConnection();