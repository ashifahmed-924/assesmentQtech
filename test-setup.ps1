# Test Script for Dashboard (PowerShell)

Write-Host "Testing Dashboard Setup..." -ForegroundColor Green

Write-Host "1. Checking project structure..." -ForegroundColor Yellow
if ((Test-Path "frontend") -and (Test-Path "backend")) {
    Write-Host "Project structure is correct" -ForegroundColor Green
} else {
    Write-Host "Missing frontend or backend directories" -ForegroundColor Red
    exit 1
}

Write-Host "2. Checking backend files..." -ForegroundColor Yellow
if ((Test-Path "backend/package.json") -and (Test-Path "backend/server.js") -and (Test-Path "backend/routes/components.js")) {
    Write-Host "Backend files are present" -ForegroundColor Green
} else {
    Write-Host "Missing backend files" -ForegroundColor Red
    exit 1
}

Write-Host "3. Checking frontend files..." -ForegroundColor Yellow
if ((Test-Path "frontend/package.json") -and (Test-Path "frontend/src/App.jsx") -and (Test-Path "frontend/src/main.jsx")) {
    Write-Host "Frontend files are present" -ForegroundColor Green
} else {
    Write-Host "Missing frontend files" -ForegroundColor Red
    exit 1
}

Write-Host "4. Checking environment files..." -ForegroundColor Yellow
if ((Test-Path "frontend/env.example") -and (Test-Path "backend/env.example")) {
    Write-Host "Environment example files are present" -ForegroundColor Green
} else {
    Write-Host "Missing environment example files" -ForegroundColor Red
    exit 1
}

Write-Host "5. Checking README files..." -ForegroundColor Yellow
if ((Test-Path "README.md") -and (Test-Path "frontend/README.md") -and (Test-Path "backend/README.md")) {
    Write-Host "README files are present" -ForegroundColor Green
} else {
    Write-Host "Missing README files" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "All checks passed! The project structure is complete." -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. cd backend; npm install; cp env.example .env" -ForegroundColor White
Write-Host "2. cd ../frontend; npm install; cp env.example .env" -ForegroundColor White
Write-Host "3. Configure your Cloudinary credentials in frontend/.env" -ForegroundColor White
Write-Host "4. Start backend: cd backend; npm run dev" -ForegroundColor White
Write-Host "5. Start frontend: cd frontend; npm run dev" -ForegroundColor White
Write-Host "6. Open http://localhost:5173" -ForegroundColor White

