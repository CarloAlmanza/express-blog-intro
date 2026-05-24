const express = require('express');
const app = express();
const port = 3000;

// Middleware per gli asset statici
app.use(express.static('public'));

// Array dei post
const posts = [
    {
        titolo: "Introduzione a JavaScript",
        contenuto: "JavaScript è un linguaggio di programmazione versatile...",
        immagine: "/images/js-post.jpg",
        tags: ["javascript", "programmazione", "web"]
    },
    {
        titolo: "Node.js per principianti",
        contenuto: "Node.js permette di eseguire JavaScript lato server...",
        immagine: "/images/node-post.jpg",
        tags: ["nodejs", "backend", "javascript"]
    },
    {
        titolo: "Express framework",
        contenuto: "Express è il framework più popolare per Node.js...",
        immagine: "/images/express-post.jpg",
        tags: ["express", "api", "routing"]
    },
    {
        titolo: "REST API con Express",
        contenuto: "Le REST API sono fondamentali per lo sviluppo moderno...",
        immagine: "/images/rest-post.jpg",
        tags: ["rest", "api", "express"]
    },
    {
        titolo: "MongoDB e Node.js",
        contenuto: "MongoDB è un database NoSQL perfetto per JavaScript...",
        immagine: "/images/mongodb-post.jpg",
        tags: ["mongodb", "database", "nosql"]
    }
];

// Rotta principale
app.get('/', (req, res) => {
    res.send('Server del mio blog');
});

// Rotta /bacheca con controllo (QUI!)
app.get('/bacheca', (req, res) => {
    if (posts.length === 0) {
        return res.status(404).json({
            error: "Nessun post trovato"
        });
    }

    res.json({
        success: true,
        count: posts.length,
        posts: posts
    });
});

// Avvio del server
app.listen(port, () => {
    console.log(`Server in ascolto su http://localhost:${port}`);
});