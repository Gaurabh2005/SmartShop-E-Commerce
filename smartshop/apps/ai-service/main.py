from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import numpy as np
import cv2
from PIL import Image
import io
import math

app = FastAPI(title="SmartShop AI Vision Worker", version="2.4.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def rgb_to_cielab(r: float, g: float, b: float):
    def pivot_rgb(c):
        c = c / 255.0
        return ((c + 0.055) / 1.055) ** 2.4 if c > 0.04045 else c / 12.92

    r_lin = pivot_rgb(r)
    g_lin = pivot_rgb(g)
    b_lin = pivot_rgb(b)

    x = (r_lin * 0.4124564 + g_lin * 0.3575761 + b_lin * 0.1804375) / 0.95047
    y = (r_lin * 0.2126729 + g_lin * 0.7151522 + b_lin * 0.0721750) / 1.00000
    z = (r_lin * 0.0193339 + g_lin * 0.1191920 + b_lin * 0.9503041) / 1.08883

    def pivot_xyz(t):
        return t ** (1/3) if t > 0.008856 else (7.787 * t) + (16 / 116)

    fx = pivot_xyz(x)
    fy = pivot_xyz(y)
    fz = pivot_xyz(z)

    L = max(0.0, (116.0 * fy) - 16.0)
    a = 500.0 * (fx - fy)
    b_val = 200.0 * (fy - fz)
    return L, a, b_val

def compute_ita(L: float, b: float) -> float:
    ita_rad = math.atan2(L - 50.0, b)
    return round(math.degrees(ita_rad), 2)

def classify_skin(ita: float, a: float, b: float):
    if ita > 55:
        band = "Very Light"
    elif ita > 41:
        band = "Light"
    elif ita > 28:
        band = "Intermediate"
    elif ita > 10:
        band = "Tan"
    elif ita > -30:
        band = "Brown"
    else:
        band = "Dark"

    if b > 0 and (a / max(b, 0.001)) < 0.75:
        undertone = "Warm (Golden/Yellow)"
        season = "autumn"
        palette = [
            {"name": "Rust Orange", "hex": "#B7410E"},
            {"name": "Mustard Gold", "hex": "#E1AD01"},
            {"name": "Deep Teal", "hex": "#005F73"},
            {"name": "Olive Green", "hex": "#556B2F"},
            {"name": "Warm Burgundy", "hex": "#800020"}
        ]
    elif (a / max(b, 0.001)) > 0.95:
        undertone = "Cool (Rosy/Pink)"
        season = "winter"
        palette = [
            {"name": "Emerald Green", "hex": "#046A38"},
            {"name": "Royal Blue", "hex": "#0B3C5D"},
            {"name": "Berry Magenta", "hex": "#9B1B30"},
            {"name": "True Black", "hex": "#1A1A1A"},
            {"name": "Pure White", "hex": "#F8F9FA"}
        ]
    else:
        undertone = "Neutral"
        season = "spring"
        palette = [
            {"name": "Peach Coral", "hex": "#F88379"},
            {"name": "Pistachio", "hex": "#93C572"},
            {"name": "Dusty Rose", "hex": "#DCAE96"},
            {"name": "Sage Green", "hex": "#9CAF88"},
            {"name": "Soft Terracotta", "hex": "#E07A5F"}
        ]

    return band, undertone, season, palette

def detect_gender(np_img):
    try:
        # Facial jawline width-to-height ratio estimation
        gray = cv2.cvtColor(np_img, cv2.COLOR_RGB2GRAY)
        face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
        faces = face_cascade.detectMultiScale(gray, 1.2, 4)
        
        if len(faces) > 0:
            (x, y, w, h) = faces[0]
            # Lower face texture / jaw structure density
            lower_face = gray[y + int(h*0.55): y + h, x: x + w]
            std_dev = float(np.std(lower_face))
            # Male facial structure & stubble density tends to produce higher texture variance in lower third
            if std_dev > 38.0 or (w / float(h) > 0.85):
                return "male"
            return "female"
    except Exception:
        pass
    return "male"

@app.get("/")
def health_check():
    return {"status": "ok", "service": "smartshop-ai-vision"}

@app.get("/v1/vision/demo-analyze")
def demo_analyze():
    L, a, b = 58.5, 14.2, 21.0
    ita = compute_ita(L, b)
    band, undertone, season, palette = classify_skin(ita, a, b)
    return {
        "status": "success",
        "gender": "male",
        "sampled_rgb": {"r": 182, "g": 134, "b": 110},
        "measured": {
            "L": round(L, 2),
            "a": round(a, 2),
            "b": round(b, 2),
            "ita": ita,
            "band": band,
            "undertone": undertone
        },
        "color_season": season,
        "best_colors": palette
    }

@app.post("/v1/vision/analyze-photo")
async def analyze_photo(file: UploadFile = File(...)):
    try:
        content = await file.read()
        image = Image.open(io.BytesIO(content)).convert("RGB")
        np_img = np.array(image)

        gender = detect_gender(np_img)

        img_ycrcb = cv2.cvtColor(np_img, cv2.COLOR_RGB2YCrCb)
        skin_mask_ycrcb = cv2.inRange(img_ycrcb, np.array([0, 133, 77], dtype=np.uint8), np.array([255, 173, 127], dtype=np.uint8))

        img_hsv = cv2.cvtColor(np_img, cv2.COLOR_RGB2HSV)
        skin_mask_hsv = cv2.inRange(img_hsv, np.array([0, 15, 50], dtype=np.uint8), np.array([25, 255, 255], dtype=np.uint8))

        combined_mask = cv2.bitwise_and(skin_mask_ycrcb, skin_mask_hsv)
        skin_pixels = np_img[combined_mask > 0]

        if len(skin_pixels) < 100:
            h, w, _ = np_img.shape
            center_patch = np_img[int(h*0.35):int(h*0.65), int(w*0.35):int(w*0.65)]
            skin_pixels = center_patch.reshape(-1, 3)

        med_r, med_g, med_b = np.median(skin_pixels, axis=0)

        L, a, b = rgb_to_cielab(float(med_r), float(med_g), float(med_b))
        ita = compute_ita(L, b)
        band, undertone, season, palette = classify_skin(ita, a, b)

        return {
            "status": "success",
            "gender": gender,
            "sampled_rgb": {"r": int(med_r), "g": int(med_g), "b": int(med_b)},
            "measured": {
                "L": round(L, 2),
                "a": round(a, 2),
                "b": round(b, 2),
                "ita": ita,
                "band": band,
                "undertone": undertone
            },
            "color_season": season,
            "best_colors": palette
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Vision Processing Error: {str(e)}")
