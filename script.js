// ==========================================
// AGRIVISION AI - PLANT DISEASE DETECTION
// Complete Frontend JavaScript
// ==========================================

// HTML ELEMENTS

const cropCards = document.querySelectorAll(".crop-card");
const leafInput = document.getElementById("leafInput");
const uploadBox = document.getElementById("uploadBox");
const uploadContent = document.getElementById("uploadContent");
const previewImage = document.getElementById("previewImage");
const detectBtn = document.getElementById("detectBtn");
const message = document.getElementById("message");
const resultBox = document.getElementById("resultBox");
const resultMessage = document.getElementById("resultMessage");

// FLASK API URL

const API_URL = "http://127.0.0.1:5000/predict";

// VARIABLES

let selectedCrop = "Tomato";
let selectedFile = null;

// CREATE DISEASE DETAILS ELEMENT IF NOT PRESENT

let diseaseDetails = document.getElementById("diseaseDetails");

if (!diseaseDetails) {
    diseaseDetails = document.createElement("div");
    diseaseDetails.id = "diseaseDetails";

    resultMessage.insertAdjacentElement("afterend", diseaseDetails);
}

diseaseDetails.style.whiteSpace = "pre-line";
diseaseDetails.style.lineHeight = "1.8";
diseaseDetails.style.marginTop = "15px";

// ==========================================
// DISEASE INFORMATION
// ==========================================

function getDiseaseInfo(disease) {

    const name = disease.toLowerCase().replace(/_/g, " ");

    // HEALTHY LEAF

    if (name.includes("healthy")) {
        return {
            symptoms: "No visible disease symptoms were identified by the model.",
            causes: "The leaf is classified as healthy based on the model prediction.",
            prevention: "Continue regular watering, proper sunlight and balanced fertilization.",
            treatment: "No disease treatment is indicated. Continue monitoring the plant."
        };
    }

    // BACTERIAL SPOT

    if (name.includes("bacterial spot")) {
        return {
            symptoms: "Small dark, water-soaked spots on leaves. Spots may enlarge and cause yellowing.",
            causes: "Bacterial infection, often spread through splashing water and contaminated tools.",
            prevention: "Use healthy seeds and seedlings. Avoid overhead watering and keep plants properly spaced.",
            treatment: "Remove badly affected leaves, sanitize tools and consult local agricultural guidance for suitable copper-based products."
        };
    }

    // EARLY BLIGHT

    if (name.includes("early blight")) {
        return {
            symptoms: "Brown spots with concentric ring patterns, often surrounded by yellow areas.",
            causes: "Fungal infection caused by Alternaria species.",
            prevention: "Remove infected plant debris, rotate crops and avoid wetting leaves.",
            treatment: "Remove severely affected leaves and use a locally approved fungicide according to its label."
        };
    }

    // LATE BLIGHT

    if (name.includes("late blight")) {
        return {
            symptoms: "Irregular dark brown or black patches on leaves. White fungal growth may appear in humid conditions.",
            causes: "Phytophthora infestans infection, which spreads rapidly in cool, wet conditions.",
            prevention: "Improve air circulation, avoid overhead irrigation and remove infected plant material.",
            treatment: "Remove affected plants or leaves as appropriate and seek prompt agricultural advice about approved fungicides."
        };
    }

    // SEPTORIA LEAF SPOT

    if (name.includes("septoria")) {
        return {
            symptoms: "Small circular spots with pale or grey centers and dark borders.",
            causes: "Fungal infection caused by Septoria lycopersici.",
            prevention: "Remove infected lower leaves, avoid overhead watering and maintain proper plant spacing.",
            treatment: "Remove infected leaves and use an approved fungicide if recommended locally."
        };
    }

    // LEAF MOLD

    if (name.includes("leaf mold")) {
        return {
            symptoms: "Yellow patches on the upper leaf surface and olive-green or grey mold underneath.",
            causes: "Fungal infection favored by high humidity and poor air circulation.",
            prevention: "Improve ventilation, reduce humidity and avoid wetting foliage.",
            treatment: "Remove affected leaves and use an appropriate locally approved fungicide if necessary."
        };
    }

    // TARGET SPOT

    if (name.includes("target spot")) {
        return {
            symptoms: "Brown circular leaf spots with concentric rings resembling a target.",
            causes: "Fungal infection commonly associated with Corynespora cassiicola.",
            prevention: "Remove infected leaves, improve air circulation and avoid excessive leaf moisture.",
            treatment: "Remove infected plant material and seek advice about suitable approved fungicides."
        };
    }

    // TOMATO MOSAIC VIRUS

    if (name.includes("mosaic")) {
        return {
            symptoms: "Mottled light and dark green leaf patterns, leaf distortion and possible stunted growth.",
            causes: "Viral infection that can spread through contaminated hands, tools or plant material.",
            prevention: "Use healthy seedlings, disinfect tools and remove infected plants as advised.",
            treatment: "There is no direct cure for viral infection. Remove infected plants and control sources of spread."
        };
    }

    // YELLOW LEAF CURL VIRUS

    if (name.includes("yellow leaf curl")) {
        return {
            symptoms: "Upward curling leaves, yellowing, reduced leaf size and stunted plant growth.",
            causes: "Tomato yellow leaf curl virus, commonly transmitted by whiteflies.",
            prevention: "Monitor and control whiteflies, use healthy seedlings and remove infected plants.",
            treatment: "There is no direct cure. Control whitefly vectors and follow local agricultural recommendations."
        };
    }

    // SPIDER MITES

    if (name.includes("spider mite")) {
        return {
            symptoms: "Tiny yellow or white speckles, leaf discoloration and sometimes fine webbing.",
            causes: "Feeding damage from spider mites, often encouraged by hot and dry conditions.",
            prevention: "Monitor leaf undersides and conserve beneficial insects.",
            treatment: "Use an appropriate labelled miticide or insecticidal soap where recommended. Follow label instructions."
        };
    }

    // UNKNOWN DISEASE

    return {
        symptoms: "The AI model detected a possible plant disease. Symptoms depend on the predicted disease.",
        causes: "The cause should be confirmed by examining the plant and its growing conditions.",
        prevention: "Maintain good field hygiene, proper spacing and appropriate watering.",
        treatment: "Consult a local agricultural expert before choosing a treatment."
    };
}

// ==========================================
// CROP SELECTION
// ==========================================

cropCards.forEach(card => {

    card.addEventListener("click", () => {

        cropCards.forEach(item => {
            item.classList.remove("active");
        });

        card.classList.add("active");

        selectedCrop = card.dataset.crop;

        message.textContent =
            selectedCrop + " selected successfully.";

        message.style.color = "#16834b";

        resultBox.style.display = "none";
    });

});

// ==========================================
// IMAGE UPLOAD
// ==========================================

leafInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) {
        return;
    }

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    // CHECK FILE TYPE

    if (!allowedTypes.includes(file.type)) {

        alert("Please upload a JPG, PNG or WEBP image.");

        this.value = "";
        selectedFile = null;

        return;
    }

    // CHECK FILE SIZE

    if (file.size > 5 * 1024 * 1024) {

        alert("Image size should be less than 5 MB.");

        this.value = "";
        selectedFile = null;

        return;
    }

    selectedFile = file;

    const reader = new FileReader();

    reader.onload = function (event) {

        previewImage.src = event.target.result;

        previewImage.style.display = "block";

        uploadContent.style.display = "none";

        message.textContent =
            "Image uploaded successfully!";

        message.style.color = "#16834b";

        resultBox.style.display = "none";

    };

    reader.readAsDataURL(file);

});

// ==========================================
// DRAG AND DROP
// ==========================================

uploadBox.addEventListener("dragover", function (event) {

    event.preventDefault();

    uploadBox.style.borderColor = "#16834b";

});

uploadBox.addEventListener("dragleave", function () {

    uploadBox.style.borderColor = "#a9cdb0";

});

uploadBox.addEventListener("drop", function (event) {

    event.preventDefault();

    uploadBox.style.borderColor = "#a9cdb0";

    const file = event.dataTransfer.files[0];

    if (!file) {
        return;
    }

    const dataTransfer = new DataTransfer();

    dataTransfer.items.add(file);

    leafInput.files = dataTransfer.files;

    leafInput.dispatchEvent(new Event("change"));

});

// ==========================================
// ANALYZE PLANT LEAF
// CONNECT TO FLASK AI MODEL
// ==========================================

detectBtn.addEventListener("click", async function () {

    // CHECK IMAGE

    if (!selectedFile) {

        message.textContent =
            "Please upload a plant leaf image first.";

        message.style.color = "#d9534f";

        resultBox.style.display = "none";

        return;
    }

    // DISABLE BUTTON

    detectBtn.disabled = true;

    detectBtn.textContent = "Analyzing...";

    message.style.color = "#16834b";

    message.textContent =
        "Analyzing your plant leaf using AI...";

    resultBox.style.display = "block";

    resultMessage.textContent =
        "Please wait. AI disease detection is in progress...";

    diseaseDetails.textContent = "";

    try {

        // SEND IMAGE TO FLASK

        const formData = new FormData();

        formData.append("image", selectedFile);

        const response = await fetch(API_URL, {

            method: "POST",

            body: formData

        });

        // READ API RESPONSE

        const data = await response.json();

        if (!response.ok || !data.success) {

            throw new Error(
                data.error || "Disease prediction failed."
            );

        }

        // GET PREDICTION

        const predictedDisease = data.disease;

        const confidence = Number(data.confidence);

        if (!predictedDisease || !Number.isFinite(confidence)) {
            throw new Error("Invalid prediction data received from Flask.");
        }

        // GET DISEASE INFORMATION

        const info = getDiseaseInfo(predictedDisease);

        // DISPLAY PREDICTION

        resultMessage.textContent =
            "🌿 Predicted Disease: " + predictedDisease +
            "\n📊 Confidence: " + confidence.toFixed(2) + "%" +
            "\n✅ AI analysis completed successfully!";

        // DISPLAY SYMPTOMS, CAUSES, PREVENTION AND TREATMENT

        diseaseDetails.textContent =

            "🔍 SYMPTOMS\n" +
            info.symptoms +

            "\n\n🦠 POSSIBLE CAUSES\n" +
            info.causes +

            "\n\n🛡️ PREVENTION\n" +
            info.prevention +

            "\n\n💊 TREATMENT\n" +
            info.treatment;

        // SUCCESS MESSAGE

        message.textContent =
            "Disease detection completed successfully!";

        message.style.color = "#16834b";

    }

    catch (error) {

        console.error("Prediction error:", error);

        resultMessage.textContent =
            "Unable to analyze the image.\n\nError: " +
            error.message;

        diseaseDetails.textContent =
            "Please check that your Flask backend is running at " +
            "http://127.0.0.1:5000 and try again.";

        message.textContent = "AI prediction failed.";

        message.style.color = "#d9534f";

    }

    finally {

        // ENABLE BUTTON AGAIN

        detectBtn.disabled = false;

        detectBtn.textContent = "Analyze Plant Leaf";

        resultBox.scrollIntoView({

            behavior: "smooth",

            block: "center"

        });

    }

});

// ==========================================
// END OF AGRIVISION AI JAVASCRIPT
// ==========================================