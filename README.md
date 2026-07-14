# Simple URL Shortener in Node.js

This is the simplest version of a URL shortener.

It uses:

- Express
- A JavaScript object as temporary storage
- No database
- No cache
- No authentication

The goal is to understand the basic flow first.

## Run

```powershell
npm install
npm start
```

The service starts on `http://localhost:3000`.

## Create Short URL

```powershell
Invoke-RestMethod http://localhost:3000/shorten -Method Post -ContentType 'application/json' -Body '{"url":"https://example.com"}'
```

Example response:

```json
{
  "shortUrl": "http://localhost:3000/1",
  "longUrl": "https://example.com/"
}
```

## Open Short URL

```text
http://localhost:3000/1
```

## How It Works

1. User sends a long URL to `POST /shorten`.
2. Server creates a small code like `1`, `2`, `3`.
3. Server stores the long URL using that code.
4. User opens `/:code`.
5. Server finds the original URL and redirects the user.
