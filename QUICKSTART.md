# Quick Start Guide

Get your config-driven app generator running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 15+ installed and running
- Git installed

## Step 1: Clone & Install (2 minutes)

```bash
# Clone the repository
git clone <your-repo-url>
cd config-app-generator

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

## Step 2: Setup Database (1 minute)

```bash
# Create PostgreSQL database
createdb configapp

# Or using psql:
psql -U postgres
CREATE DATABASE configapp;
\q
```

## Step 3: Configure Environment (1 minute)

```bash
# Backend configuration
cd backend
cp .env.example .env

# Edit .env file (use your favorite editor)
# Minimum required:
# DATABASE_URL=postgresql://postgres:postgres@localhost:5432/configapp
# JWT_SECRET=your-secret-key-here
```

## Step 4: Start Services (1 minute)

```bash
# Terminal 1 - Start Backend
cd backend
npm run dev
# Should see: "Server running on port 5000"

# Terminal 2 - Start Frontend
cd frontend
npm run dev
# Should see: "Ready on http://localhost:3000"
```

## Step 5: Create Your First App! 🎉

1. **Open browser**: http://localhost:3000

2. **Register account**:
   - Click "Register"
   - Enter email and password
   - Click "Register"

3. **Login**:
   - Enter your credentials
   - Click "Login"

4. **Create your first app**:
   - Click "Create New App"
   - Paste this config:

```json
{
  "name": "My Task Manager",
  "database": {
    "tables": [
      {
        "name": "tasks",
        "fields": [
          { "name": "title", "type": "string", "required": true },
          { "name": "description", "type": "text" },
          { "name": "completed", "type": "boolean", "default": false }
        ]
      }
    ]
  },
  "ui": {
    "pages": [
      {
        "path": "/tasks",
        "type": "table",
        "title": "All Tasks",
        "dataSource": "tasks"
      },
      {
        "path": "/tasks/new",
        "type": "form",
        "title": "New Task",
        "dataSource": "tasks",
        "fields": [
          { "name": "title", "label": "Task Title", "type": "text", "required": true },
          { "name": "description", "label": "Description", "type": "textarea" },
          { "name": "completed", "label": "Completed", "type": "checkbox" }
        ]
      }
    ]
  },
  "apis": [
    { "path": "/tasks", "method": "GET", "table": "tasks", "action": "list", "auth": true },
    { "path": "/tasks", "method": "POST", "table": "tasks", "action": "create", "auth": true },
    { "path": "/tasks/:id", "method": "DELETE", "table": "tasks", "action": "delete", "auth": true }
  ],
  "localization": {
    "defaultLanguage": "en",
    "languages": ["en", "es", "fr"]
  }
}
```

5. **Click "Create App"**

6. **Open your app**:
   - Click "Open" on your new app
   - See your dynamically generated UI!

7. **Add some tasks**:
   - Click "New Task" in sidebar
   - Fill in the form
   - Click "Submit"
   - See your task in the table!

## What Just Happened?

You just:
- ✅ Created a full-stack web application from JSON
- ✅ Generated a database schema automatically
- ✅ Created dynamic APIs
- ✅ Built a responsive UI
- ✅ Added multi-language support
- ✅ All without writing a single line of code!

## Try These Features

### 1. CSV Import
- Create a `tasks.csv` file:
```csv
title,description,completed
Buy groceries,Get milk and eggs,false
Finish project,Complete the demo,false
Call mom,Weekly check-in,true
```
- Go to "All Tasks" page
- Scroll down to "Import CSV"
- Upload your file
- Watch your data populate!

### 2. Multi-Language
- Click the language dropdown (top right)
- Switch between English, Spanish, French
- See the UI update instantly!

### 3. Grok AI Assistant
- Click the 🤖 button (bottom right)
- Ask: "How do I add a new field?"
- Get AI-powered help!

## Alternative: Docker Setup (Even Faster!)

If you have Docker installed:

```bash
# Clone repository
git clone <your-repo-url>
cd config-app-generator

# Start everything
docker-compose up --build

# That's it! Open http://localhost:3000
```

## Common Issues

### "Database connection failed"
```bash
# Make sure PostgreSQL is running
# On Mac:
brew services start postgresql

# On Linux:
sudo systemctl start postgresql

# On Windows:
# Start PostgreSQL from Services
```

### "Port 3000 already in use"
```bash
# Kill the process using port 3000
# On Mac/Linux:
lsof -ti:3000 | xargs kill -9

# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### "Module not found"
```bash
# Reinstall dependencies
cd backend && rm -rf node_modules && npm install
cd ../frontend && rm -rf node_modules && npm install
```

## Next Steps

1. **Explore Examples**: Check `examples/` folder for more configs
2. **Read Documentation**: See `README.md` for full features
3. **Customize**: Modify configs to build your own apps
4. **Deploy**: Follow `DEPLOYMENT.md` to go live

## Example Apps to Try

### Blog Platform
```bash
# Copy example config
cat examples/blog-platform.json
# Paste in "Create New App"
```

### CRM System
```bash
# Copy example config
cat examples/crm-system.json
# Paste in "Create New App"
```

### Inventory Manager
```json
{
  "name": "Inventory Manager",
  "database": {
    "tables": [
      {
        "name": "products",
        "fields": [
          { "name": "name", "type": "string", "required": true },
          { "name": "sku", "type": "string", "unique": true },
          { "name": "quantity", "type": "number", "default": 0 },
          { "name": "price", "type": "number" }
        ]
      }
    ]
  },
  "ui": {
    "pages": [
      {
        "path": "/products",
        "type": "table",
        "title": "Products",
        "dataSource": "products"
      },
      {
        "path": "/products/new",
        "type": "form",
        "title": "Add Product",
        "dataSource": "products",
        "fields": [
          { "name": "name", "label": "Product Name", "type": "text", "required": true },
          { "name": "sku", "label": "SKU", "type": "text", "required": true },
          { "name": "quantity", "label": "Quantity", "type": "number" },
          { "name": "price", "label": "Price", "type": "number" }
        ]
      }
    ]
  },
  "apis": [
    { "path": "/products", "method": "GET", "table": "products", "action": "list", "auth": true },
    { "path": "/products", "method": "POST", "table": "products", "action": "create", "auth": true }
  ]
}
```

## Tips for Success

1. **Start Simple**: Begin with basic configs, add complexity gradually
2. **Use Examples**: Copy and modify example configs
3. **Test Incrementally**: Add one feature at a time
4. **Check Logs**: Backend logs show helpful debugging info
5. **Read Errors**: Error messages guide you to fixes

## Getting Help

- **Documentation**: See `README.md` and `ARCHITECTURE.md`
- **Examples**: Check `examples/` directory
- **Testing**: See `TESTING.md` for test scenarios
- **Deployment**: See `DEPLOYMENT.md` for going live

## What Makes This Special?

Unlike traditional app builders:
- ✅ **Truly Dynamic**: Not hardcoded templates
- ✅ **Handles Errors**: Works with incomplete configs
- ✅ **Extensible**: Easy to add new features
- ✅ **Production Ready**: Built with TypeScript, Next.js, PostgreSQL
- ✅ **Full Stack**: Frontend + Backend + Database
- ✅ **Modern Stack**: React, Node.js, TypeScript

## Ready to Build?

You now have a working config-driven app generator! 

Start creating apps by defining JSON configurations. The system will:
- Generate database schemas
- Create APIs automatically
- Render dynamic UIs
- Handle authentication
- Support multiple languages
- Import CSV data
- And much more!

Happy building! 🚀
