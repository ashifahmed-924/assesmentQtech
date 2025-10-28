# Dashboard Frontend README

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
- `VITE_API_BASE`: Backend API URL (default: http://localhost:5000)
- `VITE_CLOUDINARY_CLOUD_NAME`: Your Cloudinary cloud name
- `VITE_CLOUDINARY_UPLOAD_PRESET`: Your Cloudinary unsigned upload preset

## Running

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Preview
```bash
npm run preview
```

## Features

- **React + Vite**: Fast development and build
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **Context API**: Global state management
- **Cloudinary Integration**: Unsigned image uploads
- **LocalStorage Fallback**: Offline data persistence
- **Responsive Design**: Mobile-first approach

## Pages

- `/` - Main page with editable components
- `/dashboard` - Component editing interface

## Components

- **Header**: Editable title and image upload
- **Navbar**: Editable navigation links
- **Footer**: Editable contact information
- **Dashboard**: Component editing interface

## Cloudinary Setup

1. Create a Cloudinary account
2. Create an unsigned upload preset
3. Add your cloud name and preset to `.env`
4. Images will be uploaded and stored in Cloudinary

