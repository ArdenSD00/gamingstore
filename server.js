const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Steam API Proxy
app.get('/api/steam-prices', async (req, res) => {
    // Some popular game app IDs: 730 (CS2), 570 (Dota 2), 271590 (GTA V), 1086940 (Baldur's Gate 3), 1172470 (Apex)
    const appIds = req.query.appids || '730,271590,1086940,1172470,252490'; 
    try {
        const response = await axios.get(`https://store.steampowered.com/api/appdetails?appids=${appIds}&filters=price_overview,basic`);
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching Steam prices:', error.message);
        res.status(500).json({ error: 'Failed to fetch Steam prices' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
