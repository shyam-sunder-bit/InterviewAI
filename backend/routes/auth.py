from flask import Blueprint, request, jsonify
from flask_jwt_extended import (
    create_access_token,
    jwt_required,
    get_jwt_identity
)
from models.user import User
from extensions import db
from utils.hash import hash_password, verify_password

auth = Blueprint("auth", __name__)


@auth.route("/register", methods=["POST"])
def register():
    try:
        data = request.get_json()

        name = data.get("name")
        email = data.get("email")
        password = data.get("password")

        if not name or not email or not password:
            return jsonify({
                "message": "All fields are required"
            }), 400

        existing_user = User.query.filter_by(email=email).first()

        if existing_user:
            return jsonify({
                "message": "Email already exists"
            }), 409

        hashed_password = hash_password(password)

        user = User(
            name=name,
            email=email,
            password=hashed_password
        )

        db.session.add(user)
        db.session.commit()

        return jsonify({
            "message": "User Registered Successfully"
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({
            "message": str(e)
        }), 500


@auth.route("/login", methods=["POST"])
def login():
    try:
        data = request.get_json()

        email = data.get("email")
        password = data.get("password")

        if not email or not password:
            return jsonify({
                "message": "Email and Password are required"
            }), 400

        user = User.query.filter_by(email=email).first()

        if not user:
            return jsonify({
                "message": "User not found"
            }), 404

        if not verify_password(password, user.password):
            return jsonify({
                "message": "Invalid Password"
            }), 401

        access_token = create_access_token(identity=str(user.id))

        return jsonify({
            "message": "Login Successful",
            "access_token": access_token,
            "user": {
                "id": user.id,
                "name": user.name,
                "email": user.email
            }
        }), 200

    except Exception as e:
        return jsonify({
            "message": str(e)
        }), 500


@auth.route("/profile", methods=["GET"])
@jwt_required()
def profile():

    current_user_id = get_jwt_identity()

    user = User.query.get(current_user_id)

    if not user:
        return jsonify({
            "message": "User not found"
        }), 404

    return jsonify({
        "id": user.id,
        "name": user.name,
        "email": user.email
    }), 200