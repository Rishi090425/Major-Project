# 📚 Documentation Index

Welcome to the Stock Market Dashboard project! Use this index to quickly find the documentation you need.

---

## 🚀 Getting Started
**Start here if you're new to the project**

1. **[QUICK_START.md](QUICK_START.md)** ⭐ **START HERE**
   - 5-minute setup guide
   - Prerequisites checklist
   - Common issues and fixes
   - Testing scenarios
   - Quick tips

2. **[README.md](README.md)**
   - Complete project overview
   - Tech stack details
   - Installation instructions
   - Deployment guide
   - Troubleshooting guide

---

## 📖 Learning Resources
**Understand how the project works**

3. **[CODE_STRUCTURE_GUIDE.md](CODE_STRUCTURE_GUIDE.md)** ⭐ **MUST READ**
   - Architecture overview with diagrams
   - Backend file structure explained
   - Frontend file structure explained
   - Security flow diagrams
   - Key concepts explained
   - Debugging tips
   - Learning path (7-day plan)

4. **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)**
   - Project overview
   - Complete file structure
   - Features checklist
   - Learning outcomes
   - Statistics and metrics

---

## 🔌 API Reference
**For API integration and testing**

5. **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)**
   - All endpoints listed
   - Request/response examples
   - Error responses
   - Authentication explained
   - cURL examples
   - Frontend integration examples

---

## 📁 Project Structure

```
Major Project/
├── backend/              # Node.js + Express server
│   ├── config/          # Database configuration
│   ├── models/          # MongoDB schemas
│   ├── controllers/      # Business logic
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth & Admin checks
│   ├── server.js        # Main entry point
│   ├── .env            # Environment variables
│   └── package.json    # Dependencies
│
├── frontend/            # React + Vite application
│   ├── src/
│   │   ├── context/     # AuthContext, ThemeContext
│   │   ├── pages/       # Page components
│   │   ├── components/  # Reusable components
│   │   ├── services/    # API calls
│   │   ├── App.jsx      # Main app
│   │   └── main.jsx     # Entry point
│   ├── index.html      # HTML template
│   ├── vite.config.js  # Vite config
│   ├── .env            # Environment variables
│   └── package.json    # Dependencies
│
├── README.md                    # Main documentation
├── QUICK_START.md              # 5-minute setup
├── CODE_STRUCTURE_GUIDE.md      # Learning guide
├── API_DOCUMENTATION.md        # API reference
├── PROJECT_SUMMARY.md          # Project overview
└── INDEX.md                    # This file
```

---

## 🎯 Common Tasks

### "I want to run the project"
→ Go to **[QUICK_START.md](QUICK_START.md)**

### "I want to understand how it works"
→ Go to **[CODE_STRUCTURE_GUIDE.md](CODE_STRUCTURE_GUIDE.md)**

### "I want to use the APIs"
→ Go to **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)**

### "I'm getting an error"
→ Check **[QUICK_START.md](QUICK_START.md) - Debugging Tips** section

### "I want to deploy"
→ Go to **[README.md](README.md) - Deployment** section

### "I want to know what's in the project"
→ Go to **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)**

---

## 📋 Reading Order

### For Beginners:
1. This file (INDEX.md) - Overview
2. QUICK_START.md - Get it running
3. CODE_STRUCTURE_GUIDE.md - Understand it
4. API_DOCUMENTATION.md - Learn the APIs

### For Intermediate:
1. CODE_STRUCTURE_GUIDE.md - Deep dive
2. API_DOCUMENTATION.md - API reference
3. Explore code files - Based on your needs

### For Advanced:
1. Review all code files directly
2. API_DOCUMENTATION.md - Full reference
3. README.md - Deployment and best practices

---

## 🔑 Key Concepts

### Authentication
- JWT tokens stored in localStorage
- Passwords hashed with bcrypt
- 7-day token expiration
- Role-based authorization

### State Management
- AuthContext: User and token data
- ThemeContext: Dark/Light mode toggle
- Both using React Context API

### API Integration
- Axios for HTTP requests
- Request interceptor adds JWT token
- External stock API called from backend only
- Centralized in services/api.js

### Security
- API keys in .env (never exposed)
- Password hashing (bcrypt)
- JWT validation middleware
- Role-based route protection

---

## 📞 Quick Reference

### Backend Server
- **Location**: `/backend`
- **Start**: `npm run dev`
- **Port**: 5000
- **Main File**: `server.js`

### Frontend App
- **Location**: `/frontend`
- **Start**: `npm run dev`
- **Port**: 3000
- **Main File**: `src/main.jsx`

### Database
- **Provider**: MongoDB Atlas (Cloud)
- **Connection**: Via MONGODB_URI in .env
- **Collections**: Users, Transactions

### External API
- **Provider**: Alpha Vantage or Finnhub
- **Key**: In backend .env (STOCK_API_KEY)
- **Calls**: Only from backend

---

## ✅ Features Checklist

- [x] User Signup/Login with JWT
- [x] Stock search with real-time data
- [x] Buy/Sell request submission
- [x] Admin transaction approval system
- [x] Watchlist functionality
- [x] Dark/Light mode toggle
- [x] Protected routes (User/Admin)
- [x] Responsive design
- [x] Error handling
- [x] Password hashing

---

## 🚨 Important Notes

### Before Running
1. Create MongoDB Atlas account and cluster
2. Get Alpha Vantage API key
3. Create .env files with credentials
4. Run npm install in both folders

### Before Submitting
1. Test all features manually
2. Verify no API keys in frontend
3. Check all error messages work
4. Test dark mode everywhere
5. Verify responsive on mobile
6. Read and understand all code

### Security Reminders
- ❌ Don't commit .env files
- ❌ Don't expose API keys
- ❌ Don't store passwords in plain text
- ✅ Do hash passwords with bcrypt
- ✅ Do verify JWT tokens
- ✅ Do check user roles

---

## 📚 File Navigation

| Document | Purpose | For Whom | Time |
|----------|---------|---------|------|
| QUICK_START.md | Setup & run project | Everyone | 10-15 min |
| CODE_STRUCTURE_GUIDE.md | Understand architecture | Developers | 30-45 min |
| API_DOCUMENTATION.md | API reference | API users | 20 min |
| README.md | Complete guide | Everyone | 30 min |
| PROJECT_SUMMARY.md | Project overview | Project reviewers | 15 min |

---

## 🆘 Help & Support

### If you're stuck:
1. Check QUICK_START.md - Debugging section
2. Check API_DOCUMENTATION.md - Error responses
3. Read CODE_STRUCTURE_GUIDE.md - How it works
4. Check browser DevTools - Network/Console tabs
5. Check backend logs - Error messages

### Common Issues:
- **Can't connect to backend**: Stop/restart backend
- **Stocks not loading**: Check API key and rate limit
- **Can't login**: Check MongoDB connection
- **Dark mode not working**: Clear localStorage
- **404 errors**: Check backend routes are registered

---

## 🎓 Learning Path

### Week 1: Setup & Understanding
- [ ] Read QUICK_START.md
- [ ] Get project running locally
- [ ] Test basic features
- [ ] Read CODE_STRUCTURE_GUIDE.md

### Week 2: Deep Dive
- [ ] Study backend code
- [ ] Study frontend code
- [ ] Understand authentication flow
- [ ] Test all API endpoints

### Week 3: Enhancement & Testing
- [ ] Test edge cases
- [ ] Add custom features (optional)
- [ ] Prepare for deployment
- [ ] Document your learnings

### Week 4: Deployment & Finalization
- [ ] Deploy backend
- [ ] Deploy frontend
- [ ] Test live version
- [ ] Prepare for presentation

---

## 🎯 Success Checklist

- [ ] Project runs locally without errors
- [ ] Can signup and login
- [ ] Can search stocks
- [ ] Can submit buy/sell orders
- [ ] Can view admin panel (if admin)
- [ ] Dark mode works
- [ ] Mobile responsive
- [ ] No API keys exposed
- [ ] Understand all code
- [ ] Can explain architecture
- [ ] Ready for deployment
- [ ] Ready for presentation

---

## 📞 Quick Links

- **Start**: [QUICK_START.md](QUICK_START.md)
- **Learn**: [CODE_STRUCTURE_GUIDE.md](CODE_STRUCTURE_GUIDE.md)
- **API**: [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- **Project**: [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
- **README**: [README.md](README.md)

---

## 🚀 Ready to Begin?

**Next Step**: Open [QUICK_START.md](QUICK_START.md) and follow the setup guide!

---

**Good luck with your capstone project!** 🎓

*Last Updated: February 26, 2026*
