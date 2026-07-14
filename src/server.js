'use strict';

const express = require('express');

const app = express();
const PORT = 3000;
const BASE_URL = `http://localhost:${PORT}`;

// This object is our simple in-memory "database".
// Example: urls["1"] = "https://example.com/"
const urls = {};

// Every new URL gets the next number as its short code.
let nextId = 1;

// This replaces req.on('data') and req.on('end').
// Express reads the JSON body and puts it in req.body.
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Simple URL Shortener',
    create: 'POST /shorten with JSON body: { "url": "https://example.com" }',
    open: 'GET /:code'
  });
});

app.post('/shorten', (req, res) => {
  const longUrl = req.body.url;

  if (!isValidUrl(longUrl)) {
    return res.status(400).json({
      error: 'Please send a valid http or https URL'
    });
  }

  const code = String(nextId);
  nextId += 1;

  urls[code] = longUrl;

  return res.status(201).json({
    shortUrl: `${BASE_URL}/${code}`,
    longUrl
  });
});

app.get('/:code', (req, res) => {
  const code = req.params.code;
  const longUrl = urls[code];

  if (!longUrl) {
    return res.status(404).json({
      error: 'Short URL not found'
    });
  }

  return res.redirect(longUrl);
});

function isValidUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

app.listen(PORT, () => {
  console.log(`Server running at ${BASE_URL}`);
});
