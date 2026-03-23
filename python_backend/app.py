from flask import Flask
from flask_cors import CORS
from config import Config
from models import db
import os
from dotenv import load_dotenv

load_dotenv()

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    
    # Initialize database
    db.init_app(app)
    
    # Enable CORS
    CORS(app)
    
    # Register blueprints
    from routes.auth import auth_bp
    from routes.favorites import favorites_bp
    from routes.profile import profile_bp
    from routes.search import search_bp
    from routes.activity import activity_bp
    from routes.chatbot import chatbot_bp
    
    app.register_blueprint(auth_bp, url_prefix='/api/user')
    app.register_blueprint(favorites_bp, url_prefix='/api/user/fav')
    app.register_blueprint(profile_bp, url_prefix='/api/user/profile')
    app.register_blueprint(search_bp, url_prefix='/api/user/search')
    app.register_blueprint(activity_bp, url_prefix='/api/user/useractivity')
    app.register_blueprint(chatbot_bp, url_prefix='/api/chatbot')
    
    # Create tables
    with app.app_context():
        db.create_all()
    
    return app

if __name__ == '__main__':
    app = create_app()
    PORT = int(os.getenv('PORT', 1500))
    app.run(debug=True, port=PORT)
