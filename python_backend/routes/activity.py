from flask import Blueprint, request, jsonify
from models import db, UserActivity, User

activity_bp = Blueprint('activity', __name__)


@activity_bp.route('/track', methods=['POST'])
def track_activity():
    try:
        data = request.get_json()
        
        if not data.get('userId'):
            return jsonify({'message': 'Missing userId'}), 400
        
        # Verify user exists
        user = User.query.get(int(data['userId']))
        if not user:
            return jsonify({'message': 'User not found'}), 404
        
        # Create new activity record
        new_activity = UserActivity(
            user_id=int(data['userId']),
            clicks=data.get('clicks', 0),
            time_spent=data.get('timeSpent', 0)
        )
        
        db.session.add(new_activity)
        db.session.commit()
        
        return jsonify({'message': 'Activity tracked successfully'}), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to track activity', 'details': str(e)}), 500


@activity_bp.route('/get/<user_id>', methods=['GET'])
def get_activity(user_id):
    try:
        # Verify user exists
        user = User.query.get(int(user_id))
        if not user:
            return jsonify([]), 200
        
        # Get all activities for this user
        activities = UserActivity.query.filter_by(user_id=int(user_id)).all()
        
        return jsonify([activity.to_dict() for activity in activities]), 200
    
    except Exception as e:
        return jsonify({'error': 'Failed to retrieve activities', 'details': str(e)}), 500
