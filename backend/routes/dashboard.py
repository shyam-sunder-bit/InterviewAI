from flask import Blueprint, jsonify
from sqlalchemy import func

from extensions import db
from models.interview import Interview

from models.interview import Interview

dashboard = Blueprint("dashboard", __name__)


@dashboard.route("/dashboard/<int:user_id>", methods=["GET"])
def dashboard_data(user_id):

    interviews = Interview.query.filter_by(user_id=user_id).all()

    total_interviews = len(interviews)

    completed_interviews = Interview.query.filter_by(
        user_id=user_id,
        status="completed"
    ).count()

    average_score = db_average_score(user_id)

    highest_score = highest_interview_score(user_id)

    latest = Interview.query.filter_by(
        user_id=user_id
    ).order_by(
        Interview.created_at.desc()
    ).first()

    latest_score = latest.score if latest else 0

    return jsonify({
        "total_interviews": total_interviews,
        "completed_interviews": completed_interviews,
        "average_score": average_score,
        "highest_score": highest_score,
        "latest_score": latest_score
    })


def db_average_score(user_id):

    avg = db.session.query(
        func.avg(Interview.score)
    ).filter_by(
        user_id=user_id,
        status="completed"
    ).scalar()

    return round(avg, 2) if avg else 0


def highest_interview_score(user_id):

    score = db.session.query(
        func.max(Interview.score)
    ).filter_by(
        user_id=user_id,
        status="completed"
    ).scalar()

    return score if score else 0