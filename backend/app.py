from datetime import datetime, timezone
from flask import Flask, request, jsonify
from flask_cors import CORS
import smtplib
import os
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
        "version": "1.3.0",
        "endpoints": ["/api/status", "/api/contact"]
    })

@app.route('/api/status', methods=['GET'])
def get_status():
    return jsonify({
        "service": "Jimson John Portfolio API",
        "status": "Online",
        "message": "Hello! Welcome to my Data Science Portfolio API.",
        "version": "1.3.0",
        "timestamp": datetime.now(timezone.utc).isoformat()
    })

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