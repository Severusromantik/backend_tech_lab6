const express = require('express');
const { ApolloServer } = require('apollo-server-express');
const mongoose = require('mongoose');
const typeDefs = require('./schema');
const resolvers = require('./resolvers');

async function startServer() {
    const app = express();
    
    // Еекземпляр Apollo Server
    const server = new ApolloServer({ typeDefs, resolvers });

    // Запуск Apollo
    await server.start();
    
    // Підключення Apollo до нашого Express додатку
    server.applyMiddleware({ app });

    // Підключення до MongoDB Atlas 
    const dbURI = 'mongodb+srv://useradmin:Hh77Mdba12$@cluster0.s4ouvrk.mongodb.net/?appName=Cluster0';
    mongoose.connect(dbURI)
        .then(() => console.log('MongoDB Connected via Atlas...'))
        .catch(err => console.log(err));

    app.listen(4000, () => {
        console.log(`Сервер працює на http://localhost:4000${server.graphqlPath}`);
    });
}

startServer();