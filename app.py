from flask import Flask, request, jsonify
import numpy as np
import pandas as pd
from tensorflow.keras.models import load_model
import joblib
from flask_cors import CORS

app = Flask(__name__)

# Enable CORS for React frontend
CORS(app)

# -------------------------------
# Load Model and Scaler
# -------------------------------
model = load_model("model/ecg_arrhythmia_cnn_lstm.h5")
scaler = joblib.load("model/scaler.pkl")

# Model accuracy from training
MODEL_ACCURACY = 94.28

# ECG Classes
classes = {
    0: "Normal Beat",
    1: "Supraventricular Beat",
    2: "Ventricular Beat",
    3: "Fusion Beat",
    4: "Unknown Beat"
}

# -------------------------------
# Home Route (API check)
# -------------------------------
@app.route("/")
def home():
    return jsonify({
        "message": "ECG Arrhythmia Detection API Running"
    })

# -------------------------------
# Prediction Route
# -------------------------------
@app.route("/predict", methods=["POST"])
def predict():

    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]

    if file.filename == "":
        return jsonify({"error": "No file selected"}), 400

    try:

        if file.filename.endswith(".csv"):
            data = pd.read_csv(file, header=None)

        elif file.filename.endswith(".xlsx"):
            data = pd.read_excel(file, header=None)

        else:
            return jsonify({"error": "Please upload CSV or Excel file"}), 400

    except Exception as e:
        return jsonify({"error": str(e)}), 500

    # Convert dataframe to numpy
    sample = data.values

    print("Original Shape:", sample.shape)

    # Remove label column if present
    if sample.shape[1] == 188:
        sample = sample[:, :187]

    # Validate feature size
    if sample.shape[1] != 187:
        return jsonify({
            "error": f"Model expects 187 ECG features but file has {sample.shape[1]}"
        }), 400

    # Replace NaN values
    sample = np.nan_to_num(sample)

    # Scale data
    sample_scaled = scaler.transform(sample)

    # Reshape for CNN-LSTM
    sample_scaled = sample_scaled.reshape(sample_scaled.shape[0], 187, 1)

    print("Model Input Shape:", sample_scaled.shape)

    # Prediction
    predictions = model.predict(sample_scaled)

    predicted_classes = np.argmax(predictions, axis=1)

    # Majority voting
    values, counts = np.unique(predicted_classes, return_counts=True)
    final_class = values[np.argmax(counts)]

    # Confidence
    confidence = float(np.mean(np.max(predictions, axis=1))) * 100

    result = classes.get(int(final_class), "Unknown ECG Class")

    # -------------------------------
    # Return JSON for React
    # -------------------------------
    return jsonify({
        "prediction": result,
        "confidence": round(confidence, 2),
        "model_accuracy": MODEL_ACCURACY,
        "beats_analyzed": int(len(sample))
    })


# -------------------------------
# Run Flask
# -------------------------------
if __name__ == "__main__":
    app.run(debug=True)