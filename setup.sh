#!/bin/bash

echo "🚀 Config App Generator - Setup Script"
echo "======================================"

# Check prerequisites
echo "Checking prerequisites..."

if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

if ! command -v psql &> /dev/null; then
    echo "⚠️  PostgreSQL CLI not found. Make sure PostgreSQL is installed and running."
fi

echo "✅ Prerequisites check passed"

# Setup Backend
echo ""
echo "📦 Setting up Backend..."
cd backend
npm install
cp .env.example .env
echo "✅ Backend dependencies installed"
echo "⚠️  Please edit backend/.env with your database credentials"

# Setup Frontend
echo ""
echo "📦 Setting up Frontend..."
cd ../frontend
npm install
echo "✅ Frontend dependencies installed"

# Create database
echo ""
echo "🗄️  Database Setup"
echo "Please create a PostgreSQL database named 'configapp'"
echo "Run: createdb configapp"
echo "Or use your PostgreSQL GUI tool"

echo ""
echo "✅ Setup Complete!"
echo ""
echo "Next steps:"
echo "1. Edit backend/.env with your database credentials"
echo "2. Create PostgreSQL database: createdb configapp"
echo "3. Start backend: cd backend && npm run dev"
echo "4. Start frontend: cd frontend && npm run dev"
echo "5. Open http://localhost:3000"
echo ""
echo "Or use Docker: docker-compose up --build"
