require('dotenv').config();
const express = require('express');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

// ה-Endpoint הנדרש
app.get('/services', async (req, res) => {
    try {
        const apiKey = process.env.RENDER_API_KEY;

        // ביצוע קריאת ה-GET ל-API של Render
        const response = await axios.get('https://api.render.com/v1/services?limit=20', {
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            }
        });

        // החזרת רשימת האפליקציות כ-JSON
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching services:', error.message);
        res.status(500).json({ error: 'Failed to fetch services from Render API' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});