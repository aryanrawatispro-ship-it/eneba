# Quick Start Guide

Get BetWise AI up and running in 5 minutes!

## Prerequisites Check

```bash
node --version  # Should be v18 or higher
npm --version   # Should be v8 or higher
mongod --version # Should be v5 or higher
```

## Step-by-Step Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and add your GLM-4.6 API key:

```env
GLM_API_KEY=your_actual_api_key_here
```

**Getting a GLM-4.6 API Key:**
1. Visit [https://api.z.ai](https://api.z.ai)
2. Sign up for an account
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste into your `.env` file

### 3. Start MongoDB

**Option A - Local MongoDB:**
```bash
# In a new terminal
mongod
```

**Option B - MongoDB Atlas (Recommended for production):**
1. Create free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

### 4. Start the Application

**Terminal 1 - Backend Server:**
```bash
npm run server
```

You should see:
```
Connected to database
Server running on port 3001
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

You should see:
```
- ready started server on 0.0.0.0:3000
```

### 5. Open Your Browser

Navigate to: **http://localhost:3000**

You should see the BetWise AI chat interface!

## Test the Application

Try these sample prompts:

1. **"What do you think about Manchester United vs Liverpool?"**
2. **"Give me predictions for Premier League this weekend"**
3. **"Should I bet on India in cricket?"**
4. **"What's the best value bet today?"**

## Troubleshooting

### Port Already in Use

**Error:** `Port 3000 already in use`

**Solution:**
```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=3002 npm run dev
```

### MongoDB Connection Error

**Error:** `Failed to connect to MongoDB`

**Solution:**
- Make sure MongoDB is running: `mongod`
- Check your `MONGODB_URI` in `.env`
- For Atlas, ensure your IP is whitelisted

### GLM API Error

**Error:** `GLM API error: 401`

**Solution:**
- Verify your API key in `.env`
- Check that the key is active in your GLM dashboard
- Ensure you have API credits/quota remaining

### WebSocket Not Connecting

**Error:** `Client disconnected` or `Connection refused`

**Solution:**
- Ensure backend server is running on port 3001
- Check `NEXT_PUBLIC_SOCKET_URL` in `.env` matches your backend URL
- Clear browser cache and reload

## Development Tips

### Hot Reload

Both frontend and backend support hot reload:
- **Frontend:** Saves to files in `app/` or `components/` auto-refresh
- **Backend:** Saves to files in `server/` auto-restart with nodemon

### Viewing Logs

**Backend logs:**
```bash
# Terminal running npm run server shows:
- Client connections
- Message exchanges
- API calls
- Errors
```

**Frontend logs:**
Open browser console (F12) to see:
- Socket.io connection status
- Message events
- Client-side errors

### Database Inspection

**Using MongoDB Compass:**
1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect to `mongodb://localhost:27017`
3. Browse `betwise-ai` database
4. View collections: `messages`, `sessions`

**Using MongoDB Shell:**
```bash
mongosh
use betwise-ai
db.messages.find().pretty()
db.sessions.find().pretty()
```

## Next Steps

1. **Customize the UI:** Edit components in `components/`
2. **Modify AI Behavior:** Edit system prompt in `server/services/glmService.ts`
3. **Add Features:** See `README.md` for feature roadmap
4. **Deploy:** Follow deployment guide in `README.md`

## Common Commands

```bash
# Development
npm run dev          # Start frontend
npm run server       # Start backend
npm run lint         # Lint code

# Production
npm run build        # Build frontend
npm start            # Start production frontend
npm run build:server # Build backend
npm run start:server # Start production backend
```

## Getting Help

- Check `README.md` for detailed documentation
- Review code comments in source files
- Open an issue on GitHub
- Contact support@betwise-ai.com

---

**Happy Coding! 🎯**
