"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from flask_cors import CORS

api = Blueprint('api', __name__)

# Allow CORS requests to this API
CORS(api)


@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():

    response_body = {
        "message": "Hello! I'm a message that came from the backend, check the network tab on the google inspector and you will see the GET request"
    }

    return jsonify(response_body), 200


@api.route('/signup', methods=['POST'])
def signup():
    try:
        data = request.get_json()

        if not data or not data.get('email') or not data.get('password'):
            return jsonify({"message": "Se requiere email y contraseña"}), 400

        # Verificar si el usuario ya existe
        existing_user = User.query.filter_by(email=data['email']).first()
        if existing_user:
            return jsonify({"message": "El usuario ya existe"}), 400

        # Crear nuevo usuario
        hashed_password = generate_password_hash(data['password'])
        new_user = User(
            email=data['email'],
            password=hashed_password,
            is_active=True
        )

        db.session.add(new_user)
        db.session.commit()

        return jsonify({
            "message": "Usuario creado exitosamente",
            "user": new_user.serialize()
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({"message": str(e)}), 500


@api.route('/login', methods=['POST'])
def login():
    try:
        data = request.get_json()

        if not data or not data.get('email') or not data.get('password'):
            return jsonify({"message": "Se requiere email y contraseña"}), 400

        user = User.query.filter_by(email=data['email']).first()

        if not user or not check_password_hash(user.password, data['password']):
            return jsonify({"message": "Credenciales inválidas"}), 401

        # Crear token de acceso
        access_token = create_access_token(identity=user.id)

        return jsonify({
            "message": "Inicio de sesión exitoso",
            "token": access_token,
            "user": user.serialize()
        }), 200

    except Exception as e:
        return jsonify({"message": str(e)}), 500


@api.route('/private', methods=['GET'])
@jwt_required()
def private_route():
    try:
        current_user_id = get_jwt_identity()
        user = User.query.get(current_user_id)

        if not user:
            return jsonify({"message": "Usuario no encontrado"}), 404

        return jsonify({
            "message": "Esta es una ruta privada",
            "user": user.serialize()
        }), 200

    except Exception as e:
        return jsonify({"message": str(e)}), 500


@api.route('/validate', methods=['GET'])
@jwt_required()
def validate_token():
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)

    return jsonify({
        "valid": True,
        "user": user.serialize()
    }), 200
