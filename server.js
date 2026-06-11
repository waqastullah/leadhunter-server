const express = require('express');
const cors    = require('cors');
const fetch   = require('node-fetch');
const app     = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const API_KEY = process.env.GOOGLE_API_KEY;

// ── GEOCODE
app.get('/api/geocode', async (req, res) => {
  const { address } = req.query;
  if (!address) return res.json({ error: 'address required' });
  try {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${API_KEY}`;
    const data = await (await fetch(url)).json();
    res.json(data);
  } catch(e) { res.status(500).json({ error: e.message }); }
});

// ── NEARBY SEARCH
app.get('/api/nearby', async (req, res) => {
  const { lat, lng, type, pagetoken } = req.query;
  if (!lat || !lng || !type) return res.json({ error: 'lat, lng, type required' });
  try {
    let url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=5000&type=${type}&key=${API_KEY}`;
    if (pagetoken) url += `&pagetoken=${pagetoken}`;
    const data = await (await fetch(url)).json();
    res.json(data);
  } catch(e) { res.status(500).json({ error: e.message }); }
});

// ── PLACE DETAILS
app.get('/api/details', async (req, res) => {
  const { place_id } = req.query;
  if (!place_id) return res.json({ error: 'place_id required' });
  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${place_id}&fields=name,formatted_address,formatted_phone_number,website,rating,user_ratings_total&key=${API_KEY}`;
    const data = await (await fetch(url)).json();
    res.json(data);
  } catch(e) { res.status(500).json({ error: e.message }); }
});

// ── HEALTH CHECK
app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'LeadHunter API running' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`LeadHunter server running on port ${PORT}`));
