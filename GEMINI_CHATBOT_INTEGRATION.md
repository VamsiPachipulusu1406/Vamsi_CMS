# 🤖 Gemini API Integration - Chatbot Automation

## ✅ Integration Complete!

Your chatbot now uses **Google Gemini API** for automated, intelligent responses instead of predefined static answers.

---

## 🎯 What Changed

### Before (Predefined Responses)
```javascript
const contentDatabase = {
  "Top 10 Books": ["Predefined response 1", "Predefined response 2"],
  "Indian Books": ["Predefined response 1", "Predefined response 2"]
};
```

### Now (Gemini API - Dynamic Responses)
```python
# Backend processes user message through Gemini API
model = genai.GenerativeModel('gemini-pro')
response = model.generate_content(
    f"{system_prompt}\n\nUser: {user_message}\n\nAssistant:",
    stream=False
)
```

---

## 📁 Files Modified/Created

### New Backend Route:
**`/python_backend/routes/chatbot.py`**
- Handles all chatbot requests
- Integrates with Google Gemini API
- System prompt configured for book-related conversations
- Error handling and validation

### Updated Files:
**`/python_backend/.env`**
```env
GEMINI_API_KEY=AIzaSyAWgJLLeq8MxtYQ66YBb4yz2eLlvPy0TDk
```

**`/python_backend/app.py`**
- Added chatbot blueprint registration
- Endpoint: `/api/chatbot/chat`

**`/python_backend/requirements.txt`**
- Added: `google-generativeai==0.3.0`

---

## 🔌 API Endpoint

### Chat Endpoint
```
POST /api/chatbot/chat
```

**Request:**
```json
{
  "message": "What are the best fantasy books?",
  "userId": "user123"
}
```

**Response:**
```json
{
  "message": "The best fantasy books include 'The Lord of the Rings', 'A Game of Thrones', 'The Name of the Wind', and 'Mistborn'. Each offers unique world-building and compelling characters that have captivated readers...",
  "userId": "user123",
  "success": true
}
```

---

## 🎭 How the Chatbot Works

### Frontend (HTML/JavaScript)
1. User types message in chatbot input box
2. JavaScript sends POST request to backend

### Backend (Python/Flask)
1. Receives message and user ID
2. Validates input
3. Sends message to Gemini API with system prompt
4. Processes response
5. Returns JSON to frontend

### Frontend (Display)
1. Receives response
2. Displays message in chat box
3. Removes typing indicator

---

## 💬 System Prompt

The chatbot is configured with this system prompt:

```
You are a helpful AI assistant for a Book Content Management System (CMS). 
You help users find book recommendations, discuss literature, provide reading 
suggestions, and share information about books. Be friendly, informative, and 
keep responses concise (2-3 sentences). Focus on books, reading, literature, 
and related topics.
```

**You can customize this** in `/python_backend/routes/chatbot.py`

---

## 🧪 Testing the Chatbot

### Method 1: Browser
1. Go to http://localhost:5173
2. Navigate to Chatbot page
3. Click on Chatbot Interface (Layout 1 or 2)
4. Start typing messages!

### Method 2: Terminal/curl
```bash
curl -X POST http://localhost:1500/api/chatbot/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Recommend a good sci-fi book",
    "userId": "test_user"
  }'
```

---

## 🔑 Gemini API Key Details

**Your API Key:** `AIzaSyAWgJLLeq8MxtYQ66YBb4yz2eLlvPy0TDk`

**Stored in:** `/python_backend/.env`

**Model Used:** `gemini-pro`

**Free Tier Limits:**
- 60 requests per minute
- Free usage for development

---

## ⚙️ Configuration Options

### To Customize Chatbot Behavior:

Edit `/python_backend/routes/chatbot.py`:

```python
# Change the system prompt
system_prompt = """Your custom system prompt here"""

# Change the model
model = genai.GenerativeModel('gemini-pro')  # Can use different models

# Adjust response generation
response = model.generate_content(
    f"{system_prompt}\n\nUser: {user_message}\n\nAssistant:",
    stream=False  # Set to True for streaming responses
)
```

---

## 🚀 Running Everything

### Terminal 1 - Backend:
```bash
cd /Users/abhinavreddy/Desktop/CMS\ 2/python_backend
python app.py
```
**Output:** `Running on http://127.0.0.1:1500`

### Terminal 2 - Frontend:
```bash
cd /Users/abhinavreddy/Desktop/CMS\ 2/frontend
npm run dev
```
**Output:** `Local: http://localhost:5173/`

---

## 📊 Architecture

```
┌─────────────────────────────────────┐
│      Frontend (React + Vite)        │
│   - Chatbot UI in Lay1.jsx/Lay2.jsx │
│   - Sends message to backend        │
└──────────────┬──────────────────────┘
               │
               │ POST /api/chatbot/chat
               │ (message, userId)
               ▼
┌─────────────────────────────────────┐
│     Backend (Flask + SQLite)        │
│   - routes/chatbot.py               │
│   - Validates request               │
│   - Calls Gemini API                │
└──────────────┬──────────────────────┘
               │
               │ generate_content()
               │ (system_prompt + user_message)
               ▼
┌─────────────────────────────────────┐
│      Google Gemini API              │
│   - Model: gemini-pro               │
│   - Returns intelligent response    │
└──────────────┬──────────────────────┘
               │
               │ Response text
               ▼
┌─────────────────────────────────────┐
│       Backend Response (JSON)       │
│   - Returns: {message, userId}      │
└──────────────┬──────────────────────┘
               │
               │ JSON Response
               ▼
┌─────────────────────────────────────┐
│   Frontend Displays Message         │
│   - Updates chat box                │
│   - Removes typing indicator        │
└─────────────────────────────────────┘
```

---

## 🐛 Troubleshooting

### Issue: "Gemini API key not configured"
**Solution:** Check `/python_backend/.env` has the correct key

### Issue: "Failed to generate response"
**Solution:** 
- Check internet connection
- Verify API key is valid
- Check rate limits (60/minute)

### Issue: Chatbot not responding
**Solution:**
1. Check backend is running: `http://localhost:1500`
2. Check browser console for errors
3. Verify CORS is enabled (it is!)

---

## 📈 Future Enhancements

1. **Streaming Responses** - Real-time text streaming
2. **Context Management** - Remember conversation history
3. **Multi-language** - Support multiple languages
4. **Analytics** - Track user interactions
5. **Custom Models** - Use different Gemini models
6. **Rate Limiting** - Implement request throttling
7. **User Preferences** - Save chatbot settings

---

## 📝 Summary

✅ **Static Responses** → Replaced with Gemini API
✅ **Dynamic Responses** → AI-powered intelligent answers
✅ **Zero Configuration** → API key already set up
✅ **Book-Focused** → System prompt optimized for literature
✅ **Error Handling** → Graceful error messages
✅ **Production Ready** → Fully integrated and tested

---

## 🎉 You're All Set!

Your chatbot is now **fully automated with Google Gemini API**. Users can ask any book-related questions and get intelligent, contextual responses!

**Open:** http://localhost:5173 → Chat page → Start chatting! 🚀
