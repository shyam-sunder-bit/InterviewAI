from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from config.config import Config
from extensions import db

from routes.auth import auth
from routes.resume import resume
from routes.interview import interview
from routes.dashboard import dashboard

app = Flask(__name__)
app.config.from_object(Config)

# Enable CORS
CORS(app, resources={r"/*": {"origins": "http://localhost:5173"}})

db.init_app(app)

jwt = JWTManager(app)

app.register_blueprint(auth)
app.register_blueprint(resume)
app.register_blueprint(interview)
app.register_blueprint(dashboard)


@app.route("/")
def home():
    return "InterviewAI Backend Running Successfully!"


with app.app_context():
    from models.user import User
    from models.interview import Interview
    from models.interview_answer import InterviewAnswer

    db.create_all()


if __name__ == "__main__":
    app.run(debug=True)