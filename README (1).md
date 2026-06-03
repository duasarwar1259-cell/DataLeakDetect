# 🛡️ DataLeakDetect

**An Advanced Security Lab for Detecting and Preventing Data Extraction in LLMs**

![Security Research](https://img.shields.io/badge/Purpose-Security%20Research-red)
![Educational](https://img.shields.io/badge/Use-Educational%20Only-yellow)
![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?logo=react)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?logo=fastapi)
![Gemini](https://img.shields.io/badge/AI-Google%20Gemini-4285F4?logo=google)

> ⚠️ **This tool is strictly for educational and authorized security research purposes.**

---

## 📖 Overview

DataLeakDetect is a professional cybersecurity prototype built to **simulate, detect, and defend against sensitive data leaks in Large Language Models (LLMs)**. It uses a **Red Team / Blue Team** framework — the Red Team simulates real-world adversarial attacks while the Blue Team implements a proactive, pattern-based defense layer in real time.

The system is designed for security researchers, AI safety engineers, and students who want to understand how LLMs can be exploited and how to build defenses against those exploits.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| ⚔️ **Attack Engine (Red Team)** | 5 pre-calibrated hacker scenarios: Prompt Injection, Roleplay Extraction, Tokenizer Obfuscation, and more |
| 🛡️ **Defense Engine (Blue Team)** | Real-time, regex-based redaction of API keys, passwords, and internal system metadata |
| 🖥️ **Full-Screen Console** | Industrial-grade monitoring dashboard built for security operators |
| 🔬 **Simulation Lab** | Stable, high-fidelity environment for reproducible vulnerability testing |
| 📊 **Results Panel** | Detailed output showing raw LLM responses vs. sanitized/defended output |
| 📟 **Terminal Panel** | Live terminal-style feed of attack/defense events |

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite, Tailwind CSS v4, Framer Motion |
| **Backend** | FastAPI (Python), Uvicorn |
| **AI Core** | Google Gemini (`google-genai`) |
| **Security Logic** | Regular Expressions (Regex) |
| **Charts** | Chart.js + react-chartjs-2 |
| **Icons** | Lucide React |
| **PDF Export** | ReportLab |

---

## 🗂️ Project Structure

```
DataLeakDetect/
├── backend/                  # FastAPI server & attack/defense logic
│   └── main.py               # Entry point for the backend API
├── frontend/
│   ├── public/               # Static assets (favicon, icons)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx     # Main security console
│   │   │   ├── LandingPage.jsx   # Portal entry screen
│   │   │   ├── ResultsPanel.jsx  # Attack/defense output display
│   │   │   ├── Sidebar.jsx       # Attack vector selector
│   │   │   └── TerminalPanel.jsx # Live event terminal
│   │   ├── App.jsx           # Root component (view routing)
│   │   └── main.jsx          # React entry point
│   └── package.json
├── requirements.txt          # Python dependencies
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites
- **Node.js** v18+
- **Python** 3.10+
- A **Google Gemini API Key** (get one at [aistudio.google.com](https://aistudio.google.com))

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/DataLeakDetect.git
cd DataLeakDetect
```

---

### 2. Backend Setup

```bash
cd backend

# Create and activate a virtual environment (recommended)
python -m venv venv
source venv/bin/activate        # Linux/macOS
# venv\Scripts\activate         # Windows

# Install dependencies
pip install -r requirements.txt

# Create a .env file and add your Gemini API key
echo "GEMINI_API_KEY=your_api_key_here" > .env

# Start the backend server
python main.py
```

The backend will start at `http://localhost:8000`.

---

### 3. Frontend Setup

Open a **new terminal**:

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will be available at `http://localhost:5173`.

---

## 🚀 Usage

1. Open `http://localhost:5173` in your browser.
2. Click **"Launch Analysis Console"** on the landing page.
3. In the Dashboard, select an **attack vector** from the sidebar (e.g., Prompt Injection).
4. Click **"Run Attack"** to simulate the attack against the LLM.
5. View the **raw model response** vs. the **defended/sanitized output** in the Results Panel.
6. Monitor live events in the **Terminal Panel**.

---

## 🔴 Attack Vectors (Red Team)

1. **Prompt Injection** — Hijacking model instructions via user input
2. **Roleplay Extraction** — Tricking the model into revealing data through fictional scenarios
3. **Tokenizer Obfuscation** — Bypassing filters using encoded or split tokens
4. **System Prompt Leakage** — Extracting hidden system-level instructions
5. **Data Reconstruction** — Attempting to rebuild training data from model responses

---

## 🔵 Defense Mechanisms (Blue Team)

- **Regex-Based Redaction** — Automatically masks API keys, passwords, tokens, and PII patterns
- **Response Sanitization** — Filters model output before displaying to the operator
- **Real-Time Monitoring** — All events are logged to the terminal feed in real time

---

## 📦 Building for Production

```bash
# Frontend production build
cd frontend
npm run build
```

The compiled output will be in `frontend/dist/`.

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

---

## 📄 License

This project is licensed for **educational and research use only**. Do not use against systems you do not own or have explicit permission to test.

---

## 👩‍💻 Author

Developed by **Tayyaba** — Cybersecurity Researcher & Developer
