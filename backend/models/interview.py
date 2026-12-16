from datetime import datetime
from extensions import db


class Interview(db.Model):

    __tablename__ = "interviews"

    id = db.Column(db.Integer, primary_key=True)

    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id"),
        nullable=False
    )

    resume_filename = db.Column(db.String(255))

    status = db.Column(
        db.String(20),
        default="started"
    )

    score = db.Column(
        db.Float,
        default=0
    )

    total_questions = db.Column(
        db.Integer,
        default=0
    )

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    user = db.relationship(
        "User",
        back_populates="interviews"
    )