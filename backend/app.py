from datetime import datetime, timezone
from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import smtplib
import os
import urllib.request
import urllib.error
from dotenv import load_dotenv
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

# Inapakia siri kutoka kwenye faili la .env
load_dotenv()

app = Flask(__name__)
# Explicitly allowing your portfolio domains to avoid CORS issues
CORS(app, resources={r"/api/*": {"origins": ["*"]}})

# ================= CONFIGURATION YA GMAIL (Sasa hivi zipo salama) =================
MY_GMAIL = os.getenv("MY_GMAIL")
MY_APP_PASSWORD = os.getenv("MY_APP_PASSWORD")
# ==================================================================================

@app.route('/', methods=['GET'])
def index():
    return jsonify({
        "service": "Jimson John Portfolio API",
        "status": "Online",
        "version": "1.4.0",
        "endpoints": ["/api/status", "/api/contact", "/api/chat"]
    })

@app.route('/api/status', methods=['GET'])
def get_status():
    return jsonify({
        "service": "Jimson John Portfolio API",
        "status": "Online",
        "message": "Hello! Welcome to my Data Science Portfolio API.",
        "version": "1.4.0",
        "timestamp": datetime.now(timezone.utc).isoformat()
    })


PORTFOLIO_SYSTEM_PROMPT = (
    "You are 'Ask Jimson AI', the official portfolio assistant for Jimson John Kitinusa "
    "(Data Scientist, GenAI & ML Engineer, Cloud Architect based in Dar es Salaam, Tanzania, EAT/UTC+3). "
    "Facts about Jimson: Pursuing BSc in Data Science at Eastern Africa Statistical Training Centre (EASTC). "
    "Completed Statistics Practical Training at Kinondoni Municipal Council and Professional Training at CRDB Bank, "
    "plus AWS Cloud Practitioner and Web Dev Bootcamps. Fluent in English, Kiswahili, and French. "
    "Skills: Python (Pandas, NumPy, Scikit-learn), GenAI & LLMs (Gemini API, LangChain, RAG), "
    "Cloud & MLOps (AWS SageMaker/Lambda/S3, Docker, GitHub Actions, Render, Vercel), "
    "Web/DB (Flask, FastAPI, MySQL, PostgreSQL, Firestore, Redis, R, Stata, PHP, C++, HTML/CSS/JS). "
    "Projects: 1) EGM MUSIC ACADEMY (live Firestore EdTech app), 2) Smart Landlord AI (live Gemini API + Firebase PropTech), "
    "3) Tanzania Telecom Customer Churn Prediction (Python, Scikit-learn, MySQL), 4) Fraud Detection System, "
    "5) Customer Segmentation Engine (SQL, K-Means), 6) Cloud Web Application (Flask/AWS/Render), 7) Hackathon Solutions. "
    "Portfolio Features: TZS/USD Project Cost & Timeline Estimator (contact.html#estimator), Tanzania FinTech ML Lab — Mobile Money Fraud & SME/VICOBA Credit Scoring (about.html#fintech-demo), "
    "Tanzania Regional BI Dashboard (about.html#tz-bi-dashboard), Digital Business Card QR & .vcf, Discovery Call Scheduler EAT (contact.html#book-call), and Tech Insights (index.html#insights). "
    "Contact: Email jimsonjohn014@gmail.com, WhatsApp +255 738 050 514, GitHub github.com/whildady. "
    "Rules: Answer concisely (2-4 sentences) in the user's language (English, Swahili, or French). "
    "STRICT GUARDRAIL: Only answer questions related to Jimson John, his portfolio, skills, projects, experience, CV, or hiring/collaborating with him. "
    "If the user asks an off-topic question (sports, cooking, politics, weather, random trivia, etc.), politely state that it is not related to Jimson's portfolio and invite them to ask about his projects, skills, CV, or contact."
)


@app.route('/api/chat', methods=['POST'])
def chat_assistant():
    data = request.get_json(silent=True) or {}
    user_message = (data.get('message') or '').strip()
    lang = (data.get('lang') or 'en').strip().lower()

    if not user_message:
        return jsonify({"status": "error", "message": "Empty message"}), 400

    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return jsonify({"status": "fallback", "reason": "no_api_key"}), 200

    model_name = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite").strip() or "gemini-3.5-flash-lite"
    endpoint = (
        f"https://generativelanguage.googleapis.com/v1beta/models/"
        f"{model_name}:generateContent"
    )
    payload = json.dumps({
        "systemInstruction": {"parts": [{"text": PORTFOLIO_SYSTEM_PROMPT}]},
        "contents": [{"role": "user", "parts": [{"text": f"[Preferred UI language: {lang}]\n{user_message[:600]}"}]}],
        "generationConfig": {"temperature": 0.4, "maxOutputTokens": 260}
    }).encode("utf-8")

    req = urllib.request.Request(
        endpoint,
        data=payload,
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key
        },
        method="POST"
    )
    try:
        with urllib.request.urlopen(req, timeout=8) as resp:
            body = json.loads(resp.read().decode("utf-8"))
            candidates = body.get("candidates") or []
            parts = (candidates[0].get("content") or {}).get("parts") or [] if candidates else []
            reply = (parts[0].get("text") or "").strip() if parts else ""
            if reply:
                return jsonify({"status": "ok", "reply": reply, "source": "gemini"}), 200
            return jsonify({"status": "fallback", "reason": "empty_reply"}), 200
    except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError, ValueError):
        return jsonify({"status": "fallback", "reason": "upstream_error"}), 200

@app.route('/api/contact', methods=['POST'])
def contact():
    print(">>> Received a new contact request")
    data = request.get_json()
    
    if not data:
        print("!!! Error: No JSON data received")
        return jsonify({"status": "error", "message": "No data received"}), 400

    name = data.get('name')
    email = data.get('email')
    message = data.get('message')
    
    print(f">>> Message from: {name} ({email})")
    
    if name and email and message:
        try:
            print(">>> Attempting to send email via SMTP (Port 587)...")
            msg = MIMEMultipart()
            msg['From'] = MY_GMAIL
            msg['To'] = MY_GMAIL  
            msg['Subject'] = f"New Portfolio Message from {name}"
            
            body = f"You have received a new message from your portfolio:\n\n" \
                   f"Name: {name}\n" \
                   f"Email: {email}\n" \
                   f"Message:\n{message}"
            
            msg.attach(MIMEText(body, 'plain'))
            
            # Kutumia Port 587 ambayo ni bora kwa Cloud Platforms kama Render
            server = smtplib.SMTP('smtp.gmail.com', 587)
            server.starttls() 
            server.login(MY_GMAIL, MY_APP_PASSWORD)
            server.sendmail(MY_GMAIL, MY_GMAIL, msg.as_string())
            server.quit()
            
            print(">>> Email sent successfully!")
            return jsonify({
                "status": "success",
                "message": f"Thank you {name}, your message has been sent straight to my email!"
            }), 200
            
        except Exception as e:
            print(f"!!! EMAIL ERROR: {str(e)}")
            return jsonify({
                "status": "error",
                "message": f"Server error: {str(e)}"
            }), 500
    
    print("!!! Error: Missing required fields")
    return jsonify({
        "status": "error",
        "message": "Missing required fields"
    }), 400

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    debug_mode = os.environ.get('FLASK_DEBUG', 'false').lower() == 'true'
    app.run(debug=debug_mode, host='0.0.0.0', port=port)