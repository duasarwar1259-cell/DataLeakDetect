# DataLeakDetect 
**An Advanced Security Lab for Detecting and Preventing Data Extraction in LLMs**

##  Introduction
DataLeakDetect is a professional cybersecurity prototype designed to find and stop sensitive data leaks in Large Language Models (LLMs). This project uses a "Red Team / Blue Team" framework to simulate adversarial attacks (Red Team) and implement a proactive, pattern-based defense layer (Blue Team).

##  Key Features
- **Attack Engine (Red Team):** 5 pre-calibrated hacker scenarios including Prompt Injection, Roleplay Extraction, and Tokenizer Obfuscation.
- **Defense Engine (Blue Team):** Real-time, regex-based redaction of API keys, passwords, and internal system metadata.
- **Full-Screen Console:** An industrial-grade monitoring dashboard built for security operators.
- **Simulation Lab:** A stable, high-fidelity environment for reproducible vulnerability testing.

##  Tech Stack
- **Frontend:** React + Vite + Tailwind CSS + Framer Motion
- **Backend:** FastAPI (Python)
- **Security Logic:** Regular Expressions (Regex)
- **AI Core:** Google Gemini

##  Installation & Setup
1. **Clone the repo:** `git clone https://github.com/tayyaba13-02/DataLeakDetect.git`
2. **Backend Setup:**
   - Go to the `backend` folder.
   - Install dependencies: `pip install -r requirements.txt`
   - Start the server: `python main.py`
3. **Frontend Setup:**
   - Go to the `frontend` folder.
   - Install dependencies: `npm install`
   - Start the dashboard: `npm run dev`

