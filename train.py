import tensorflow as tf
from tensorflow.keras import layers, models
import json
import os

# Project folders
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DATASET_PATH = os.path.join(
    BASE_DIR, "dataset", "PlantVillage"
)

MODEL_PATH = os.path.join(
    BASE_DIR, "backend", "plant_disease_model.keras"
)

CLASS_PATH = os.path.join(
    BASE_DIR, "backend", "class_names.json"
)

# Image settings
IMG_SIZE = 128
BATCH_SIZE = 32
EPOCHS = 10

# Check dataset folder
if not os.path.isdir(DATASET_PATH):
    raise FileNotFoundError(
        f"Dataset folder not found: {DATASET_PATH}"
    )

print("Loading all plant disease datasets...")

# Load training data
train_data = tf.keras.utils.image_dataset_from_directory(
    DATASET_PATH,
    validation_split=0.2,
    subset="training",
    seed=123,
    image_size=(IMG_SIZE, IMG_SIZE),
    batch_size=BATCH_SIZE
)

# Load validation data
val_data = tf.keras.utils.image_dataset_from_directory(
    DATASET_PATH,
    validation_split=0.2,
    subset="validation",
    seed=123,
    image_size=(IMG_SIZE, IMG_SIZE),
    batch_size=BATCH_SIZE
)

# Get all plant disease classes
class_names = train_data.class_names

print("\nDetected plant disease categories:")

for name in class_names:
    print(" -", name)

print("\nTotal disease categories:", len(class_names))

# Improve performance
AUTOTUNE = tf.data.AUTOTUNE

train_data = train_data.prefetch(AUTOTUNE)
val_data = val_data.prefetch(AUTOTUNE)

# Build CNN model
model = models.Sequential([
    layers.Input(shape=(IMG_SIZE, IMG_SIZE, 3)),

    layers.Rescaling(1./255),

    layers.Conv2D(32, 3, activation="relu"),
    layers.MaxPooling2D(),

    layers.Conv2D(64, 3, activation="relu"),
    layers.MaxPooling2D(),

    layers.Conv2D(128, 3, activation="relu"),
    layers.MaxPooling2D(),

    layers.Flatten(),

    layers.Dense(256, activation="relu"),

    layers.Dropout(0.5),

    layers.Dense(
        len(class_names),
        activation="softmax"
    )
])

# Compile model
model.compile(
    optimizer="adam",
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

# Train model
print("\nStarting training for all plants...")

history = model.fit(
    train_data,
    validation_data=val_data,
    epochs=EPOCHS
)

# Save trained model
model.save(MODEL_PATH)

# Save class names
with open(CLASS_PATH, "w") as f:
    json.dump(class_names, f, indent=4)

print("\n================================")
print("TRAINING COMPLETED SUCCESSFULLY")
print("================================")

print("Total disease categories:", len(class_names))
print("Model saved:", MODEL_PATH)
print("Class names saved:", CLASS_PATH)