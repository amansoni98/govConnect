from flask import Blueprint, request, jsonify, current_app, send_from_directory
from werkzeug.utils import secure_filename
from models import db, Complaint, User
from ai_classifier import classify_department
import os
import uuid

complaints_bp = Blueprint('complaints', __name__)

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@complaints_bp.route('/', methods=['POST'])
def submit_complaint():
    title = request.form.get('title', '').strip()
    description = request.form.get('description', '').strip()
    user_id = request.form.get('user_id')

    if not title or not description or not user_id:
        return jsonify({'error': 'Title, description and user_id are required'}), 400

    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404

    department = classify_department(title, description)

    image_path = None
    if 'image' in request.files:
        file = request.files['image']
        if file and file.filename and allowed_file(file.filename):
            ext = file.filename.rsplit('.', 1)[1].lower()
            filename = f"{uuid.uuid4().hex}.{ext}"
            upload_folder = current_app.config['UPLOAD_FOLDER']
            os.makedirs(upload_folder, exist_ok=True)
            file.save(os.path.join(upload_folder, filename))
            image_path = filename

    complaint = Complaint(
        title=title,
        description=description,
        department=department,
        user_id=int(user_id),
        image_path=image_path
    )
    db.session.add(complaint)
    db.session.commit()
    return jsonify({'message': 'Complaint submitted', 'complaint': complaint.to_dict()}), 201

@complaints_bp.route('/user/<int:user_id>', methods=['GET'])
def get_user_complaints(user_id):
    status = request.args.get('status')
    query = Complaint.query.filter_by(user_id=user_id)
    if status and status != 'All':
        query = query.filter_by(status=status)
    complaints = query.order_by(Complaint.created_at.desc()).all()
    return jsonify([c.to_dict() for c in complaints]), 200

@complaints_bp.route('/all', methods=['GET'])
def get_all_complaints():
    search = request.args.get('search', '').lower()
    status = request.args.get('status', '')
    department = request.args.get('department', '')

    query = Complaint.query.join(User)
    if search:
        query = query.filter(
            db.or_(
                Complaint.title.ilike(f'%{search}%'),
                User.name.ilike(f'%{search}%'),
                Complaint.department.ilike(f'%{search}%')
            )
        )
    if status and status != 'All':
        query = query.filter(Complaint.status == status)
    if department and department != 'All':
        query = query.filter(Complaint.department == department)

    complaints = query.order_by(Complaint.created_at.desc()).all()
    return jsonify([c.to_dict() for c in complaints]), 200

@complaints_bp.route('/<int:complaint_id>', methods=['PUT'])
def update_complaint(complaint_id):
    complaint = Complaint.query.get_or_404(complaint_id)
    data = request.get_json()
    if 'status' in data:
        complaint.status = data['status']
    if 'department' in data:
        complaint.department = data['department']
    db.session.commit()
    return jsonify({'message': 'Updated', 'complaint': complaint.to_dict()}), 200

@complaints_bp.route('/<int:complaint_id>', methods=['DELETE'])
def delete_complaint(complaint_id):
    complaint = Complaint.query.get_or_404(complaint_id)
    if complaint.image_path:
        img_file = os.path.join(current_app.config['UPLOAD_FOLDER'], complaint.image_path)
        if os.path.exists(img_file):
            os.remove(img_file)
    db.session.delete(complaint)
    db.session.commit()
    return jsonify({'message': 'Deleted'}), 200

@complaints_bp.route('/uploads/<filename>', methods=['GET'])
def serve_image(filename):
    return send_from_directory(current_app.config['UPLOAD_FOLDER'], filename)
