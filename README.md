# NexusAI — Backend API

## Installation

```bash
npm install
```

## Configuration

```bash
cp .env.example .env
# Ouvrez .env et ajoutez votre clé API Anthropic
```

Obtenez votre clé sur : https://console.anthropic.com

## Démarrage

```bash
# Production
npm start

# Développement (rechargement auto)
npm run dev
```

## Endpoint

POST /api/chat
Content-Type: application/json

{
  "messages": [...],
  "system": "..." (optionnel)
}

## Hébergement

- **Railway** : connectez votre repo GitHub, ajoutez ANTHROPIC_API_KEY dans les variables d'environnement
- **Render** : même principe, service Web gratuit disponible
- **Vercel** : renommez server.js en api/chat.js (format serverless)
- **VPS** : npm start, utilisez PM2 pour la production
