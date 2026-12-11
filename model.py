import json
from pathlib import Path
from io import BytesIO

import numpy as np
import tensorflow as tf
from PIL import Image
from flask import Flask, request, jsonify
from flask_cors import CORS

# Paths
BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = BASE_DIR / "plant_disease_model.keras"
CLASS_PATH = BASE_DIR / "class_names.json"

IMG_SIZE = 128

# Flask app
app = Flask(__name__)
CORS(app)

# Load trained model
model = tf.keras.models.load_model(MODEL_PATH)

# Load original training class names
with open(CLASS_PATH, "r") as f:
    class_names = json.load(f)

print("Model loaded successfully!")
print("Classes:", len(class_names))


@app.route("/")
def home():
    return jsonify({
        "message": "Plant Disease Detection API is running"
    })


@app.route("/predict", methods=["POST"])
def predict():

    if "image" not in request.files:
        return jsonify({"error": "Please upload an image"}), 400

    try:
        file = request.files["image"]

        img = Image.open(
            BytesIO(file.read())
        ).convert("RGB")

        img = img.resize((IMG_SIZE, IMG_SIZE))

        img_array = np.array(img, dtype=np.float32)
        img_array = np.expand_dims(img_array, axis=0)

        # Model already includes Rescaling(1./255)
        predictions = model.predict(img_array, verbose=0)

        index = int(np.argmax(predictions[0]))

        disease = class_names[index]
        confidence = float(predictions[0][index]) * 100

        return jsonify({
            "success": True,
            "disease": disease,
            "confidence": round(confidence, 2)
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )