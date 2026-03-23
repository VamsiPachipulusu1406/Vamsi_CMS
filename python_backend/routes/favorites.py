from flask import Blueprint, request, jsonify
from models import db, Favorite, User
import jwt
import os

favorites_bp = Blueprint('favorites', __name__)
SECRET_KEY = os.getenv('SECRET_KEY', '1234')


@favorites_bp.route('/addfav', methods=['POST'])
def add_favorite():
    try:
        data = request.get_json()
        
        required_fields = ['id', 'email', 'title', 'url']
        if not all(field in data for field in required_fields):
            return jsonify({'message': 'Missing required fields'}), 400
        
        # Check if book already exists
        existing = Favorite.query.filter_by(
            email=data['email'],
            book_id=data['id']
        ).first()
        
        if existing:
            return jsonify({'message': 'book already exists in favourites'}), 400
        
        # Get user by email
        user = User.query.filter_by(email=data['email']).first()
        if not user:
            return jsonify({'message': 'User not found'}), 404
        
        # Create new favorite
        new_fav = Favorite(
            user_id=user.id,
            book_id=data['id'],
            email=data['email'],
            title=data['title'],
            url=data['url'],
            description=data.get('desc'),
            author=data.get('author'),
            preview=data.get('preview')
        )
        
        db.session.add(new_fav)
        db.session.commit()
        
        return jsonify({'message': 'added to favourites'}), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': str(e)}), 500


@favorites_bp.route('/displayfav', methods=['POST'])
def display_favorites():
    try:
        data = request.get_json()
        
        if not data.get('email'):
            return jsonify({'message': 'Email is required'}), 400
        
        # Find user
        user = User.query.filter_by(email=data['email']).first()
        if not user:
            return jsonify({'message': 'User not found'}), 404
        
        # Get all favorites for user
        favorites = Favorite.query.filter_by(email=data['email']).all()
        
        if not favorites:
            return jsonify({'message': 'no books available', 'findfav': []}), 200
        
        findfav = [fav.to_dict() for fav in favorites]
        
        return jsonify({
            'message': 'favourites fetched',
            'findfav': findfav
        }), 200
    
    except Exception as e:
        return jsonify({'message': str(e)}), 500


@favorites_bp.route('/deletefav/<int:fav_id>', methods=['DELETE'])
def delete_favorite(fav_id):
    try:
        favorite = Favorite.query.get(fav_id)
        
        if not favorite:
            return jsonify({'message': 'Favorite not found'}), 404
        
        db.session.delete(favorite)
        db.session.commit()
        
        return jsonify({'message': 'item deleted'}), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': str(e)}), 500
