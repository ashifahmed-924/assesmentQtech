# Dashboard: React + Tailwind Frontend & Node/Express Backend

A complete Dashboard implementation with Cloudinary unsigned image upload functionality.

## Project Structure

```
/frontend          # React + Vite + Tailwind frontend
/backend           # Node.js + Express backend
```

## Features

- **Frontend**: React with Vite, Tailwind CSS, Context API
- **Backend**: Express server with CORS and component management
- **Image Upload**: Cloudinary unsigned upload with preview
- **Persistence**: Backend API + localStorage fallback
- **Components**: Editable Header, Navbar, Footer
- **Dashboard**: Complete component editing interface

## Quick Start

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Then open: **http://localhost:5173**

## Environment Setup

1. Copy `.env.example` to `.env` in both frontend and backend
2. Configure your Cloudinary credentials in frontend `.env`
3. Optionally configure MongoDB URL in backend `.env`

## API Endpoints

- `GET /api/components` - Fetch component data
- `POST /api/components` - Save component data

