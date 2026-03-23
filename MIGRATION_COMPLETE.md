# BookCMS - Migration Complete! 🎉

## Project Successfully Migrated from MongoDB to SQLite with Python Backend

### ✅ What Was Done

1. **Created Python Backend** (`/python_backend`)
   - Flask web framework
   - SQLite database (no external dependencies needed!)
   - All endpoints fully functional
   - JWT authentication
   - Password hashing with bcrypt

2. **Database Migration**
   - Replaced MongoDB with SQLite
   - Created SQLAlchemy ORM models:
     - `User` - User authentication
     - `Favorite` - Saved books
     - `Search` - Search history
     - `UserActivity` - User engagement tracking

3. **API Endpoints** (All working on Port 1500)
   - **Authentication**: `/api/user/register`, `/api/user/login`
   - **Favorites**: `/api/user/fav/addfav`, `/api/user/fav/displayfav`, `/api/user/fav/deletefav/<id>`
   - **Profile**: `/api/user/profile/displayprofile/<token>`, `/api/user/profile/update`
   - **Search**: `/api/user/search/save`, `/api/user/search/get/<userId>`
   - **Activity**: `/api/user/useractivity/track`, `/api/user/useractivity/get/<userId>`

4. **Frontend** 
   - No changes needed to React code (same API calls work!)
   - Running on Port 5173

---

## 🚀 How to Use

### Start Backend (Python):
```bash
cd /Users/abhinavreddy/Desktop/CMS\ 2/python_backend
python app.py
```
**Runs on**: http://localhost:1500

### Start Frontend (React):
```bash
cd /Users/abhinavreddy/Desktop/CMS\ 2/frontend
npm run dev
```
**Runs on**: http://localhost:5173

---

## 📊 Database Structure

All data is stored locally in `python_backend/bookcms.db` (SQLite file)

### Tables:
- **users** - User accounts with hashed passwords
- **favorites** - Saved books per user
- **searches** - Search history per user
- **user_activities** - Click tracking and time spent per user

---

## 🔧 Project Structure

```
/python_backend/
├── app.py                 # Flask app entry point
├── config.py              # Configuration
├── models.py              # SQLAlchemy models
├── .env                   # Environment variables
├── requirements.txt       # Python dependencies
└── routes/
    ├── auth.py           # Login/Register
    ├── favorites.py      # Favorite books
    ├── profile.py        # User profile
    ├── search.py         # Search history
    └── activity.py       # User activity tracking
```

---

## 🎯 Key Features

✅ User Registration & Login (JWT tokens)
✅ Add/Remove Favorites
✅ View Favorites
✅ Search History Tracking
✅ User Activity Tracking
✅ Profile Management
✅ CORS Enabled
✅ Local SQLite Database (No external DB needed!)
✅ Automatic table creation on startup

---

## ⚡ Environment Variables

Configured in `python_backend/.env`:
```
FLASK_ENV=development
FLASK_APP=app.py
PORT=1500
SECRET_KEY=1234
DATABASE_URL=sqlite:///bookcms.db
```

---

## 🎉 Summary

Your project is now **100% functional with SQLite and Python**! 

- ✅ Backend running on port 1500
- ✅ Frontend running on port 5173
- ✅ All API endpoints working
- ✅ Database auto-created on startup
- ✅ No MongoDB needed!

**Open** http://localhost:5173 in your browser to see the app! 🚀
