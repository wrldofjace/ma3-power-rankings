const express = require('express');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let db;
(async () => {
    db = await open({ filename: './ma3_catalog.db', driver: sqlite3.Database });
    
    await db.exec(`
        CREATE TABLE IF NOT EXISTS matatus (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            route_code TEXT NOT NULL,
            tagline TEXT,
            description TEXT,
            image_url TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    `);
    console.log("Database Ready: The Street Catalog is Live.");
})();

// Get all submissions (Newest first)
app.get('/api/gallery', async (req, res) => {
    const rows = await db.all('SELECT * FROM matatus ORDER BY created_at DESC');
    res.json(rows);
});

// Post a new machine
app.post('/api/submit', async (req, res) => {
    const { name, route, tagline, description, image_url } = req.body;
    await db.run(
        `INSERT INTO matatus (name, route_code, tagline, description, image_url) VALUES (?, ?, ?, ?, ?)`,
        [name, route, tagline, description, image_url]
    );
    res.json({ success: true });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));