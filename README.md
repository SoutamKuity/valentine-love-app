# Valentine Love App ❤️

A fun compatibility test app for couples!

## Quick Start

### Easy Way (Windows):
1. Double-click `start.bat` 
2. Both servers will start automatically
3. Browser will open at `http://localhost:8080`

### Manual Way:

**Terminal 1 - Start Backend:**
```bash
cd backend
npm start
```
Expected output: `Server running on port 5000` and `❤️ MongoDB Connected`

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npx http-server -p 8080
```
Expected output: `http://127.0.0.1:8080`

**Then open in browser:**
```
http://localhost:8080
```

## How to Use

1. **Person A** opens the homepage and scans QR code
2. **Person A** selects role (Boy/Girl) and answers 3 questions:
   - Favorite Color
   - Favorite Food
   - Dream Date
3. **Person A** gets a new QR code - shares it with **Person B**
4. **Person B** scans and guesses **Person A**'s answers
5. **See Compatibility Score** (0-100%)

## Setup Requirements

- Node.js installed
- MongoDB Atlas account with connection string in `.env`
- Two browsers/devices (or two tabs)

## Environment Variables

Backend expects `.env` file:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/valentine
PORT=5000
NODE_ENV=development
```

## Project Structure

```
valentine-love-app/
├── backend/
│   ├── server.js       # Express server & API
│   ├── db.js           # MongoDB connection
│   ├── models/
│   │   └── Session.js  # Data model
│   └── package.json
├── frontend/
│   ├── index.html      # Landing page (QR code generator)
│   ├── role.html       # Select Boy/Girl
│   ├── first.html      # Answer questions
│   ├── second.html     # Guess partner
│   ├── result.html     # Compatibility score
│   └── style.css       # Styling
└── start.bat           # Startup script
```

## API Endpoints

- `POST /start` - Create new session
- `POST /first/:id` - Save first person answers
- `POST /second/:id` - Save second person answers & calculate score
- `GET /result/:id` - Get compatibility score

## Troubleshooting

**QR code not showing:**
- Make sure backend is running on port 5000
- Check browser console for errors (F12)
- Refresh the page

**Can't connect to MongoDB:**
- Check `.env` file has correct MONGO_URI
- Verify MongoDB Atlas IP whitelist
- Test connection string in another tool

**"Cannot find module" error:**
- Run `npm install` in backend folder
- Make sure you're in the correct directory

## Deployment

See `DEPLOYMENT.md` for instructions to deploy on Render.
