const express = require('express');
const { nanoid } = require('nanoid');

const app = express();
app.use(express.json());

// key = short code, value = { originalUrl, clicks, createdAt }
const urls = {};

// ── POST /shorten 
// Body: { "url": "https://google.com" }
app.post('/shorten', (req, res) => {
  const { url } = req.body;

  if (!url || !url.startsWith('http')) {
    return res.status(400).json({ error: 'valid url starting with http is required' });
  }

  const shortCode = nanoid(6);

  urls[shortCode] = {
    originalUrl: url,
    clicks: 0,
    createdAt: new Date().toISOString(),
  };

  res.status(201).json({
    shortCode,
    shortUrl: `http://localhost:3000/${shortCode}`,
    originalUrl: url,
  });
});

// ── GET /stats/:code ──────────────────────────────────────
//The reason /stats/:code must come first is that Express matches routes in declaration order, 
//and more specific routes should always be defined before more general ones.
//It does not redirect the user.
//It simply returns information (statistics) about a shortened URL.
app.get('/stats/:code', (req, res) => {
  const entry = urls[req.params.code];

  if (!entry) {
    return res.status(404).json({ error: 'short url not found' });
  }

  res.json({
    shortCode: req.params.code,
    originalUrl: entry.originalUrl,
    clicks: entry.clicks,
    createdAt: entry.createdAt,
  });
});

// ── GET /:code ────────────────────────────────────────────
// Redirects browser to the original URL, increments click count
app.get('/:code', (req, res) => {
  const entry = urls[req.params.code];

  if (!entry) {
    return res.status(404).json({ error: 'short url not found' });
  }

  entry.clicks += 1;

  // 301 = permanent redirect
  res.redirect(301, entry.originalUrl);
});

app.listen(3000, () => {
  console.log('URL Shortener running on http://localhost:3000');
});