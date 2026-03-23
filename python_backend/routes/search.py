from flask import Blueprint, request, jsonify
from models import db, Search, User
from datetime import datetime

search_bp = Blueprint('search', __name__)


@search_bp.route('/save', methods=['POST'])
def save_search():
    try:
        data = request.get_json()
        
        if not data.get('userId') or not data.get('query'):
            return jsonify({'message': 'Missing required fields'}), 400
        
        # Verify user exists
        user = User.query.get(int(data['userId']))
        if not user:
            return jsonify({'message': 'User not found'}), 404
        
        # Create new search record
        new_search = Search(
            user_id=int(data['userId']),
            query=data['query']
        )
        
        db.session.add(new_search)
        db.session.commit()
        
        return jsonify({'message': 'Search saved successfully'}), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to save search', 'details': str(e)}), 500


@search_bp.route('/get/<user_id>', methods=['GET'])
def get_searches(user_id):
    try:
        # Verify user exists
        user = User.query.get(int(user_id))
        if not user:
            return jsonify([]), 200
        
        # Get all searches for this user
        searches = Search.query.filter_by(user_id=int(user_id)).all()
        
        return jsonify([search.to_dict() for search in searches]), 200
    
    except Exception as e:
        return jsonify({'error': 'Failed to retrieve searches', 'details': str(e)}), 500
