from flask import Flask, request, jsonify
from flask_cors import CORS
import smtplib
import os
from dotenv import load_dotenv  # ILIREKEBISHWA: load_file imetolewa kwa kuwa haihitajiki
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

# Inapakia siri kutoka kwenye faili la .env
load_dotenv()

app = Flask(__name__)
CORS(app)

# ================= CONFIGURATION YA GMAIL (Sasa hivi zipo salama) =================
MY_GMAIL = os.getenv("MY_GMAIL")
MY_APP_PASSWORD = os.getenv("MY_APP_PASSWORD")
# ==================================================================================

@app.route('/api/status', methods=['GET'])
def get_status():
    return jsonify({
        "status": "Online",
        "message": "Hello! Welcome to my Data Science Portfolio API.",
        "version": "1.2.0"
    })

@app.route('/api/contact', methods=['POST'])
def contact():
    data = request.get_json()
    
    name = data.get('name')
    email = data.get('email')
    message = data.get('message')
    
    if name and email and message:
        try:
            msg = MIMEMultipart()
            msg['From'] = MY_GMAIL
            msg['To'] = MY_GMAIL  
            msg['Subject'] = f"New Portfolio Message from {name}"
            
            body = f"You have received a new message from your portfolio:\n\n" \
                   f"Name: {name}\n" \
                   f"Email: {email}\n" \
                   f"Message:\n{message}"
            
            msg.attach(MIMEText(body, 'plain'))
            
            # SMTP kwa kutumia Port 465 (SSL)
            server = smtplib.SMTP_SSL('smtp.gmail.com', 465)
            server.login(MY_GMAIL, MY_APP_PASSWORD)
            server.sendmail(MY_GMAIL, MY_GMAIL, msg.as_string())
            server.quit()
            
            return jsonify({
                "status": "success",
                "message": f"Thank you {name}, your message has been sent straight to my email!"
            }), 200
            
        except Exception as e:
            print("\n========== EMAIL ERROR ==========")
            print(str(e))
            print("=================================\n")
            return jsonify({
                "status": "error",
                "message": "System could not send the email at this moment."
            }), 500
    
    return jsonify({
        "status": "error",
        "message": "Missing required fields"
    }), 400

if __name__ == '__main__':
    # ILIREKEBISHWA: os.environ.get('PORT') inairuhusu Render kuchagua port yenyewe mtandaoni
    port = int(os.environ.get('PORT', 5000))
    app.run(debug=True, host='0.0.0.0', port=port)
# %%