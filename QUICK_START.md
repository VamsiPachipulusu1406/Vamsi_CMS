# 🚀 Quick Start Guide

## Start Your BookCMS in 2 Steps

### Step 1️⃣: Backend (Python)
```bash
cd /Users/abhinavreddy/Desktop/CMS\ 2/python_backend
python app.py
```
✅ Runs on: **http://localhost:1500**

### Step 2️⃣: Frontend (React)
```bash
cd /Users/abhinavreddy/Desktop/CMS\ 2/frontend
npm run dev
```
✅ Runs on: **http://localhost:5173**

### Step 3️⃣: Open Browser
Go to: **http://localhost:5173**

---

## 🎯 Key Features

| Feature | How to Use |
|---------|-----------|
| 📖 **Search Books** | Type query on home page, see Google Books results |
| ❤️ **Save Favorites** | Click heart on book card, view in Favorites page |
| 🤖 **Chat with AI** | Click Chatbot → Ask book questions → Get AI responses |
| 👤 **Manage Profile** | View/edit your name in Profile page |
| 🔍 **Search History** | Automatically tracked, visible on home page |
| 🌐 **Translate** | Use Translator component for multi-language |

---

## 🔑 Test Credentials

### Create New Account
- Go to: http://localhost:5173/register
- Enter: Name, Email, Password
- Login with new credentials

### Test Account (if pre-populated)
- Email: `test@example.com`
- Password: `password123`

---

## 💬 Chatbot Examples

**You:** "What's a good sci-fi book?"
**Bot:** "Great question! Some excellent sci-fi choices include 'Dune', 'Foundation', and 'The Three-Body Problem'..."

**You:** "Recommend Indian authors"
**Bot:** "India has amazing authors like Arundhati Roy, Salman Rushdie, and Amish Tripathi..."

**You:** "Best books for beginners?"
**Bot:** "For beginners, 'The Alchemist', 'To Kill a Mockingbird', and 'Charlotte's Web' are excellent..."

---

## 📊 Tech Stack

**Backend:** Python Flask + SQLite
**Frontend:** React 18 + Tailwind CSS + Vite
**AI:** Google Gemini API
**Auth:** JWT + Bcrypt
**API:** RESTful

---

## 🔧 Environment

**Backend Port:** 1500
**Frontend Port:** 5173
**Database:** SQLite (bookcms.db)
**API Key:** Gemini API (already configured)

---

## 🛠️ Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend won't start | Check port 1500 is free: `lsof -i :1500` |
| Frontend won't start | Check port 5173 is free: `lsof -i :5173` |
| Can't connect to backend | Ensure backend is running first |
| Chatbot not responding | Check internet connection |
| Can't login | Register new account first |

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `python_backend/app.py` | Backend entry point |
| `python_backend/.env` | Gemini API key |
| `python_backend/bookcms.db` | SQLite database |
| `frontend/src/App.jsx` | Frontend routing |
| `frontend/public/lay1.html` | Chatbot UI |

---

## ✅ Checklist

- ✅ Backend running on port 1500
- ✅ Frontend running on port 5173
- ✅ SQLite database created
- ✅ Gemini API key configured
- ✅ All routes working
- ✅ Chatbot responding to messages

---

## 🎓 First Time Use

1. **Register** - Create account at `/register`
2. **Login** - Sign in with credentials
3. **Search** - Find books on home page
4. **Save** - Add favorites with heart icon
5. **Chat** - Ask questions to AI chatbot
6. **View** - Check Favorites & Profile pages

---

## 📚 Documentation Files

- `PROJECT_COMPLETE.md` - Full project overview
- `SETUP_COMPLETE.md` - Detailed setup guide
- `GEMINI_CHATBOT_INTEGRATION.md` - Chatbot details
- `MIGRATION_COMPLETE.md` - MongoDB → SQLite migration
- `QUICK_START.md` - This file!

---

## 🎉 You're Ready!

Your BookCMS is fully operational with AI-powered chatbot. Start by creating an account and exploring the features!

**Questions?** Check the documentation files in the project root.

**Happy reading! 📚🤖**
