# Dashboard Backend README

## Setup

1. Install dependencies:
```bash
npm install
```

2. Copy environment file:
```bash
cp env.example .env
```

3. Configure environment variables in `.env`:
- `PORT`: Server port (default: 5000)
- `MONGO_URL`: MongoDB connection string (optional)

## Running

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## API Endpoints

- `GET /api/components` - Fetch component data
- `POST /api/components` - Save component data
- `GET /health` - Health check

## Features

- Express server with CORS enabled
- MongoDB integration (optional, falls back to in-memory storage)
- Component data management
- JSON API responses

