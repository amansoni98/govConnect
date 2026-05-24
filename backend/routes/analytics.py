from flask import Blueprint, jsonify
from models import db, Complaint
from datetime import datetime, timedelta
from sqlalchemy import func

analytics_bp = Blueprint('analytics', __name__)

@analytics_bp.route('/stats', methods=['GET'])
def get_stats():
    total = Complaint.query.count()
    pending = Complaint.query.filter_by(status='Pending').count()
    ongoing = Complaint.query.filter_by(status='Ongoing').count()
    completed = Complaint.query.filter_by(status='Completed').count()
    resolution_rate = round((completed / total * 100), 1) if total > 0 else 0

    # By department
    dept_data = db.session.query(
        Complaint.department, func.count(Complaint.id)
    ).group_by(Complaint.department).all()
    by_department = [{'department': d, 'count': c} for d, c in dept_data]

    # Monthly trends (last 6 months)
    monthly = []
    for i in range(5, -1, -1):
        date = datetime.utcnow() - timedelta(days=30 * i)
        month_start = date.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
        if month_start.month == 12:
            month_end = month_start.replace(year=month_start.year + 1, month=1)
        else:
            month_end = month_start.replace(month=month_start.month + 1)
        count = Complaint.query.filter(
            Complaint.created_at >= month_start,
            Complaint.created_at < month_end
        ).count()
        monthly.append({'month': month_start.strftime('%b %Y'), 'count': count})

    return jsonify({
        'total': total,
        'pending': pending,
        'ongoing': ongoing,
        'completed': completed,
        'resolution_rate': resolution_rate,
        'by_department': by_department,
        'monthly_trends': monthly
    }), 200
