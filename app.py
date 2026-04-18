from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app) 

@app.route('/calcular', methods=['POST'])
def calcular():
    dados = request.get_json()
    expressao = dados.get('expressao', '')
    
    try:
  
        resultado = eval(expressao)
        return jsonify({"resultado": resultado})
    except Exception as e:
        return jsonify({"resultado": "Erro"}), 400

if __name__ == '__main__':
    app.run(port=5000, debug=True)