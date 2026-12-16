from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
from utils.parser import extract_text
from services.ai_service import analyze_resume, generate_questions
import os

resume = Blueprint("resume", __name__)

UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@resume.route("/upload", methods=["POST"])
def upload_resume():

    if "resume" not in request.files:
        return jsonify({
            "message": "No file selected"
        }), 400

    file = request.files["resume"]

    if file.filename == "":
        return jsonify({
            "message": "No file selected"
        }), 400

    filename = secure_filename(file.filename)

    filepath = os.path.join(UPLOAD_FOLDER, filename)

    file.save(filepath)

    resume_text = extract_text(filepath)

    ai_analysis = analyze_resume(resume_text)

    questions = generate_questions(resume_text)

    return jsonify({
        "message": "Resume Uploaded Successfully",
        "filename": filename,
        "resume_text": resume_text,
        "ai_analysis": ai_analysis,
        "questions": questions
    }), 200