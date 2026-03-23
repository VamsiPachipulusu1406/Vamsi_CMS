from flask import Blueprint, request, jsonify
import google.generativeai as genai
import os

chatbot_bp = Blueprint('chatbot', __name__)

# Configure Gemini API
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)


@chatbot_bp.route('/chat', methods=['POST'])
def chat():
    """
    Chat endpoint that uses Gemini API for automated responses
    """
    try:
        data = request.get_json()
        user_message = data.get('message', '').strip()
        user_id = data.get('userId', 'anonymous')
        
        if not user_message:
            return jsonify({'error': 'Message cannot be empty'}), 400
        
        # Check if API key is configured
        if not GEMINI_API_KEY:
            return jsonify({'error': 'Gemini API key not configured'}), 500
        
        # Create system prompt for book-related chatbot
        system_prompt = """You are a helpful AI assistant for a Book Content Management System (CMS). 
You help users find book recommendations, discuss literature, provide reading suggestions, and share information about books.
Be friendly, informative, and keep responses concise (2-3 sentences).
Focus on books, reading, literature, and related topics."""
        
        # Generate response using Gemini API
        model = genai.GenerativeModel('gemini-pro')
        
        response = model.generate_content(
            f"{system_prompt}\n\nUser: {user_message}\n\nAssistant:",
            stream=False
        )
        
        bot_message = response.text.strip()
        
        return jsonify({
            'message': bot_message,
            'userId': user_id,
            'success': True
        }), 200
    
    except Exception as e:
        print(f"Chatbot error: {str(e)}")
        return jsonify({
            'error': f'Failed to generate response: {str(e)}',
            'success': False
        }), 500
