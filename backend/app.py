from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
CORS(app)

# Configuração do banco (SQLite)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# Modelo da tabela
class Transaction(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    value = db.Column(db.Float, nullable=False)

# Criar o banco automaticamente
with app.app_context():
    db.create_all()

# GET - listar transações
@app.route('/transactions', methods=['GET'])
def get_transactions():
    transactions = Transaction.query.all()

    result = []
    for t in transactions:
        result.append({
            "id": t.id,
            "name": t.name,
            "value": t.value
        })

    return jsonify(result)

# POST - adicionar transação
@app.route('/transactions', methods=['POST'])
def add_transaction():
    data = request.json

    transaction = Transaction(
        name=data["name"],
        value=data["value"]
    )

    db.session.add(transaction)
    db.session.commit()

    return jsonify({
        "id": transaction.id,
        "name": transaction.name,
        "value": transaction.value
    }), 201

# DELETE - remover transação
@app.route('/transactions/<int:id>', methods=['DELETE'])
def delete_transaction(id):
    transaction = Transaction.query.get(id)

    if transaction:
        db.session.delete(transaction)
        db.session.commit()
        return '', 204

    return {'error': 'Not found'}, 404

if __name__ == '__main__':
    app.run(debug=True)