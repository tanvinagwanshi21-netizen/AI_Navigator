
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager, create_access_token
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv
from flasgger import Swagger
import os

# =====================================
# LOAD ENVIRONMENT VARIABLES
# =====================================

load_dotenv()

# =====================================
# INITIALIZE FLASK APPLICATION
# =====================================

app = Flask(__name__)

CORS(app)

# =====================================
# SWAGGER CONFIGURATION
# =====================================

app.config["SWAGGER"] = {
    "title": "AI Career Navigator API",
    "uiversion": 3
}

swagger = Swagger(app)

# =====================================
# JWT CONFIGURATION
# =====================================

app.config["JWT_SECRET_KEY"] = os.getenv(
    "JWT_SECRET_KEY",
    "dev-secret-change-before-production"
)

jwt = JWTManager(app)

# =====================================
# DATABASE CONFIGURATION
# =====================================

database_url = os.getenv("DATABASE_URL")

if not database_url:
    raise RuntimeError(
        "DATABASE_URL is missing. Check your .env file."
    )

app.config["SQLALCHEMY_DATABASE_URI"] = database_url
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

# =====================================
# USER DATABASE MODEL
# =====================================

class User(db.Model):

    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)

    name = db.Column(
        db.String(100),
        nullable=False
    )

    email = db.Column(
        db.String(150),
        unique=True,
        nullable=False
    )

    password = db.Column(
        db.String(255),
        nullable=False
    )


# =====================================
# HOME API
# =====================================

@app.route("/", methods=["GET"])
def home():
    """
    Check Backend Status
    ---
    tags:
      - Home
    responses:
      200:
        description: Backend is running successfully
    """

    return jsonify({
        "message": "AI Career Navigator Backend is running!"
    }), 200


# =====================================
# SWAGGER TEST API
# =====================================

@app.route("/swagger-test", methods=["GET"])
def swagger_test():
    """
    Swagger Test API
    ---
    tags:
      - Testing
    responses:
      200:
        description: Swagger is working successfully
    """

    return jsonify({
        "message": "Swagger is working!"
    }), 200


# =====================================
# USER REGISTRATION API
# =====================================

@app.route("/api/auth/register", methods=["POST"])
def register():
    """
    Register New User
    ---
    tags:
      - Authentication
    consumes:
      - application/json
    parameters:
      - in: body
        name: body
        required: true
        schema:
          type: object
          required:
            - name
            - email
            - password
          properties:
            name:
              type: string
              example: Tanvi
            email:
              type: string
              example: tanvi@example.com
            password:
              type: string
              example: Test@12345
    responses:
      201:
        description: Registration successful
      400:
        description: Invalid request
      409:
        description: Email already registered
      500:
        description: Database error
    """

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "message": "Invalid request. JSON data is required."
        }), 400

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not isinstance(name, str) or not isinstance(email, str) or not isinstance(password, str):
        return jsonify({
            "message": "Invalid field values"
        }), 400

    if not name or not email or not password:
        return jsonify({
            "message": "All fields are required"
        }), 400

    if len(password) < 8:
        return jsonify({
            "message": "Password must be at least 8 characters"
        }), 400

    try:

        existing_user = User.query.filter_by(
            email=email
        ).first()

        if existing_user:
            return jsonify({
                "message": "Email already registered"
            }), 409

        hashed_password = generate_password_hash(password)

        new_user = User(
            name=name,
            email=email,
            password=hashed_password
        )

        db.session.add(new_user)
        db.session.commit()

        return jsonify({
            "message": "Registration successful!"
        }), 201

    except Exception as e:

        db.session.rollback()

        app.logger.exception("Registration error")

        return jsonify({
            "message": "Database error"
        }), 500


# =====================================
# USER LOGIN API
# =====================================

@app.route("/api/auth/login", methods=["POST"])
def login():
    """
    Login User
    ---
    tags:
      - Authentication
    consumes:
      - application/json
    parameters:
      - in: body
        name: body
        required: true
        schema:
          type: object
          required:
            - email
            - password
          properties:
            email:
              type: string
              example: tanvi@example.com
            password:
              type: string
              example: Test@12345
    responses:
      200:
        description: Login successful
      400:
        description: Invalid request
      401:
        description: Invalid email or password
      500:
        description: Login error
    """

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "message": "Request JSON data is missing"
        }), 400

    email = data.get("email", "")
    password = data.get("password", "")

    if not isinstance(email, str) or not isinstance(password, str):
        return jsonify({
            "message": "Invalid field values"
        }), 400

    email = email.strip().lower()

    if not email or not password:
        return jsonify({
            "message": "Email and password are required"
        }), 400

    try:

        user = User.query.filter_by(
            email=email
        ).first()

        if user is None or not check_password_hash(
            user.password, password
        ):
            return jsonify({
                "message": "Invalid email or password"
            }), 401

        access_token = create_access_token(
            identity=str(user.id)
        )

        return jsonify({
            "message": "Login successful",
            "access_token": access_token,
            "user": {
                "id": user.id,
                "name": user.name,
                "email": user.email
            }
        }), 200

    except Exception:

        app.logger.exception("Login error")

        return jsonify({
            "message": "Login error"
        }), 500


# =====================================
# CREATE DATABASE TABLES
# =====================================

with app.app_context():
    db.create_all()


# =====================================
# START FLASK BACKEND
# =====================================

if __name__ == "__main__":

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
