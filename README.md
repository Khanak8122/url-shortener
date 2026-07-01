# URL Shortener

A REST API that shortens URLs and tracks clicks.

## Run locally
```bash
npm install
node index.js
```

## Endpoints

| Method | Endpoint        | Description                  |
|--------|-----------------|-------------------------------|
| POST   | /shorten        | Create a short URL           |
| GET    | /:code          | Redirect to original URL     |
| GET    | /stats/:code    | Get click stats for a URL    |