from datetime import datetime
from extensions import db


class InterviewAnswer(db.Model):

    __tablename__ = "interview_answers"

    id = db.Column(db.Integer, primary_key=True)

    interview_id = db.Column(
        db.Integer,
        db.ForeignKey("interviews.id"),
        nullable=False
    )

    question = db.Column(db.Text, nullable=False)

    answer = db.Column(db.Text)

    evaluation = db.Column(db.Text)

    score = db.Column(db.Float, default=0)

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )