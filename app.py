from flask import Flask, jsonify
import time
import random

app = Flask(__name__)


@app.route("/")
def index():
    return jsonify({"message": "Welcome to the Load Testing Demo API", "status": "ok"})


@app.route("/health")
def health():
    return jsonify({"status": "healthy"})


@app.route("/api/data")
def data():
    # Simulate a lightweight data fetch
    items = [{"id": i, "value": f"item-{i}"} for i in range(1, 11)]
    return jsonify({"items": items, "count": len(items)})


@app.route("/api/compute")
def compute():
    # Simulate a short computation
    result = sum(i * i for i in range(1000))
    return jsonify({"result": result})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
