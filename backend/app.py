from flask import Flask
from flask_cors import CORS
from models import db, User
from routes.auth import auth_bp
from routes.complaints import complaints_bp
from routes.analytics import analytics_bp
from werkzeug.security import generate_password_hash
import os

def create_app():
    app = Flask(__name__)

    BASE_DIR = os.path.abspath(os.path.dirname(__file__))
    app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{os.path.join(BASE_DIR, 'govcomplaints.db')}"
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['UPLOAD_FOLDER'] = os.path.join(BASE_DIR, 'uploads')
    app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB

    CORS(app, resources={r"/api/*": {"origins": "*"}})
    db.init_app(app)

    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(complaints_bp, url_prefix='/api/complaints')
    app.register_blueprint(analytics_bp, url_prefix='/api/analytics')

    with app.app_context():
        db.create_all()
        seed_admin(app)

    return app

def seed_admin(app):
    with app.app_context():
        if not User.query.filter_by(email='admin@gov.in').first():
            admin = User(
                name='Administrator',
                email='admin@gov.in',
                password=generate_password_hash('admin123'),
                is_admin=True
            )
            db.session.add(admin)
            db.session.commit()
            print("✅ Admin account seeded: admin@gov.in / admin123")

if __name__ == '__main__':
    app = create_app()
    print("🚀 GovConnect backend running at http://localhost:5000")
    app.run(debug=True, port=5000)
