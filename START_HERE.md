# Quick Start Guide

## Prerequisites
- MongoDB running on localhost:27017
- Node.js 18+ installed

## Step 1: Start MongoDB

Make sure MongoDB is running:

```bash
# Check if MongoDB is running
mongosh

# If not running, start it:
# On Windows: Start MongoDB service from Services
# On Mac: brew services start mongodb-community
# On Linux: sudo systemctl start mongod
```

## Step 2: Seed Default User

```bash
cd backend
npm run seed
```

This creates the default user:
- **Email**: user@gmail.com
- **Password**: user123

## Step 3: Start Backend

```bash
cd backend
npm run dev
```

You should see:
```
MongoDB connected successfully
Database initialized successfully
Server running on port 5000
```

## Step 4: Start Frontend

Open a new terminal:

```bash
cd frontend
npm run dev
```

Frontend will start on http://localhost:3000

## Step 5: Login

1. Go to http://localhost:3000
2. Click "Login"
3. Use credentials:
   - Email: **user@gmail.com**
   - Password: **user123**

## Step 6: Grok Setup (Optional)

After login, you'll see the Grok API setup page:

**Option 1: Add Grok API Key**
- Get your API key from https://x.ai
- Paste it in the form
- Click "Save API Key"

**Option 2: Skip Setup**
- Click "Skip for Now"
- You can add the API key later
- Grok assistant will show an error if you try to use it without a key

## Step 7: Create Your First App

1. Click "Create New App"
2. Use the pre-filled example config or paste your own
3. Click "Create App"
4. Click "Open" to see your generated app!

## Features Available

✅ Dynamic app generation from JSON
✅ Multi-language support (EN, ES, FR)
✅ CSV import/export
✅ Authentication (email/password + Google OAuth)
✅ Grok AI assistant (with your API key)
✅ User-scoped data isolation

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Start MongoDB service

### Port Already in Use
```
Error: Port 5000 is already in use
```
**Solution**: Kill the process or change PORT in backend/.env

### Default User Already Exists
```
Default user already exists
```
**Solution**: This is normal, you can login with user@gmail.com / user123

## Next Steps

- Create different types of apps (task manager, blog, CRM)
- Import CSV data
- Switch languages
- Try the Grok AI assistant
- Explore the example configs in `examples/` folder

## Demo Credentials

**Email**: user@gmail.com  
**Password**: user123

Enjoy building! 🚀
