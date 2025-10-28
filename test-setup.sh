# Test Script for Dashboard

echo "Testing Dashboard Setup..."

echo "1. Checking project structure..."
if [ -d "frontend" ] && [ -d "backend" ]; then
    echo "Project structure is correct"
else
    echo "Missing frontend or backend directories"
    exit 1
fi

echo "2. Checking backend files..."
if [ -f "backend/package.json" ] && [ -f "backend/server.js" ] && [ -f "backend/routes/components.js" ]; then
    echo "Backend files are present"
else
    echo "Missing backend files"
    exit 1
fi

echo "3. Checking frontend files..."
if [ -f "frontend/package.json" ] && [ -f "frontend/src/App.jsx" ] && [ -f "frontend/src/main.jsx" ]; then
    echo "Frontend files are present"
else
    echo "Missing frontend files"
    exit 1
fi

echo "4. Checking environment files..."
if [ -f "frontend/env.example" ] && [ -f "backend/env.example" ]; then
    echo "Environment example files are present"
else
    echo "Missing environment example files"
    exit 1
fi

echo "5. Checking README files..."
if [ -f "README.md" ] && [ -f "frontend/README.md" ] && [ -f "backend/README.md" ]; then
    echo "README files are present"
else
    echo "Missing README files"
    exit 1
fi

echo ""
echo "All checks passed! The project structure is complete."
echo ""
echo "Next steps:"
echo "1. cd backend && npm install && cp env.example .env"
echo "2. cd ../frontend && npm install && cp env.example .env"
echo "3. Configure your Cloudinary credentials in frontend/.env"
echo "4. Start backend: cd backend && npm run dev"
echo "5. Start frontend: cd frontend && npm run dev"
echo "6. Open http://localhost:5173"

