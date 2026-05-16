/*
   /server/server.js
   The Backend Brain using Express & File-based DB
*/

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public'))); // Serve Frontend

// Database Path
const DB_PATH = path.join(__dirname, 'data', 'database.json');

// Helper: Read DB
const getDB = () => {
    if (!fs.existsSync(DB_PATH)) {
        // Initialize if missing
        const initial = { properties: [], leads: [], subscribers: [] };
        fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
        fs.writeFileSync(DB_PATH, JSON.stringify(initial));
        return initial;
    }
    return JSON.parse(fs.readFileSync(DB_PATH));
};

// Helper: Write DB
const saveDB = (data) => fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));

// --- API ROUTES ---

// 1. GET ALL PROPERTIES
app.get('/api/properties', (req, res) => {
    const db = getDB();
    res.json(db.properties);
});

// 2. SUBMIT LEAD (High Priority)
app.post('/api/leads', (req, res) => {
    const { name, phone, type, message } = req.body;
    if (!name || !phone) return res.status(400).json({ error: 'Name and Phone required' });

    const db = getDB();
    const newLead = {
        id: 'lead_' + Date.now(),
        date: new Date().toISOString(),
        name, phone, type, message,
        status: 'New'
    };
    
    db.leads.push(newLead);
    saveDB(db);
    
    console.log(`[NEW LEAD] ${name} - ${phone}`);
    res.status(200).json({ success: true, message: 'We will call you shortly.' });
});

// 3. ADMIN: ADD PROPERTY
app.post('/api/admin/properties', (req, res) => {
    // Basic auth check would go here
    const property = req.body;
    const db = getDB();
    property.id = 'prop_' + Date.now();
    db.properties.push(property);
    saveDB(db);
    res.json({ success: true, id: property.id });
});

// 4. ADMIN: GET DASHBOARD STATS
app.get('/api/admin/stats', (req, res) => {
    const db = getDB();
    res.json({
        totalLeads: db.leads.length,
        totalProperties: db.properties.length,
        recentLeads: db.leads.slice(-5).reverse()
    });
});

// Fallback for SPA
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Rayvaanah Server running on port ${PORT}`));