from flask import Blueprint, request, jsonify
from services.ai_service import evaluate_answer
from models.interview import Interview
from models.interview_answer import InterviewAnswer
from extensions import db
import json

interview = Blueprint("interview", __name__)


@interview.route("/evaluate-answer", methods=["POST"])
def evaluate():

    data = request.get_json()

    interview_id = data.get("interview_id")
    question = data.get("question")
    answer = data.get("answer")

    if not interview_id or not question or not answer:
        return jsonify({
            "message": "Interview ID, Question and Answer are required"
        }), 400

    interview_data = Interview.query.get(interview_id)

    if not interview_data:
        return jsonify({
            "message": "Interview not found"
        }), 404

    result = evaluate_answer(question, answer)

    interview_answer = InterviewAnswer(
        interview_id=interview_id,
        question=question,
        answer=answer,
        evaluation=json.dumps(result),
        score=result["score"]
    )

    db.session.add(interview_answer)
    db.session.commit()

    return jsonify({
        "message": "Answer Evaluated Successfully",
        "evaluation": result
    }), 200


@interview.route("/save-interview", methods=["POST"])
def save_interview():

    data = request.get_json()

    user_id = data.get("user_id")
    resume_filename = data.get("resume_filename")
    score = data.get("score")
    total_questions = data.get("total_questions")

    if not user_id:
        return jsonify({
            "message": "User ID is required"
        }), 400

    interview_data = Interview(
        user_id=user_id,
        resume_filename=resume_filename,
        score=score,
        total_questions=total_questions,
        status="started"
    )

    db.session.add(interview_data)
    db.session.commit()

    return jsonify({
        "message": "Interview Saved Successfully",
        "interview_id": interview_data.id
    }), 201


@interview.route("/history/<int:user_id>", methods=["GET"])
def interview_history(user_id):

    interviews = Interview.query.filter_by(user_id=user_id).all()

    history = []

    for interview_data in interviews:

        history.append({
            "id": interview_data.id,
            "resume_filename": interview_data.resume_filename,
            "score": interview_data.score,
            "total_questions": interview_data.total_questions,
            "status": interview_data.status,
            "created_at": interview_data.created_at.strftime("%Y-%m-%d %H:%M:%S")
        })

    return jsonify({
        "message": "Interview History Fetched Successfully",
        "history": history
    }), 200


@interview.route("/complete-interview/<int:interview_id>", methods=["POST"])
def complete_interview(interview_id):

    interview_data = Interview.query.get(interview_id)

    if not interview_data:
        return jsonify({
            "message": "Interview not found"
        }), 404

    answers = InterviewAnswer.query.filter_by(
        interview_id=interview_id
    ).all()

    if len(answers) == 0:
        return jsonify({
            "message": "No answers found"
        }), 400

    total_score = sum(answer.score for answer in answers)

    average_score = round(total_score / len(answers), 2)

    interview_data.score = average_score
    interview_data.status = "completed"

    db.session.commit()

    return jsonify({
        "message": "Interview Completed Successfully",
        "final_score": average_score,
        "questions_attempted": len(answers),
        "status": "completed"
    }), 200