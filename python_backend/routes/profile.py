from flask import Blueprint, request, jsonify
from models import db, User
import jwt
import os

profile_bp = Blueprint('profile', __name__)
SECRET_KEY = os.getenv('SECRET_KEY', '1234')


@profile_bp.route('/displayprofile/<token>', methods=['GET'])
def display_profile(token):
    try:
        # Decode token
        data = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
        user_id = data['id']
        
        # Find user
        user = User.query.get(user_id)
        if not user:
            return jsonify({'message': 'User not found'}), 404
        
        return jsonify({
            'message': 'token recieved',
            'data': user.to_dict()
        }), 200
    
    except jwt.ExpiredSignatureError:
        return jsonify({'message': 'Token has expired'}), 401
    except jwt.InvalidTokenError:
        return jsonify({'message': 'Invalid token'}), 401
    except Exception as e:
        return jsonify({'message': str(e)}), 500


@profile_bp.route('/update', methods=['PUT'])
def update_profile():
    try:
        data = request.get_json()
        
        if not data.get('_id') or not data.get('name'):
            return jsonify({'message': 'Missing required fields'}), 400
        
        user = User.query.get(int(data['_id']))
        if not user:
            return jsonify({'message': 'User not found'}), 404
        
        user.name = data['name']
        db.session.commit()
        
        return jsonify({
            'message': 'update successful',
            'updateduser': user.to_dict()
        }), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': str(e)}), 500
