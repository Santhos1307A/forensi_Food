# 🛡️ ForensiFood AI

**AI-Powered Fraud Detection for Food Delivery Platforms**

> *Ever had someone claim their biryani arrived spoiled — using a photo they downloaded from Google?*  
> That's food delivery fraud, and it costs platforms **₹2,000+ crore every year** in India alone.  
> ForensiFood AI catches it in **under 2.5 seconds**.

---

## 🤔 What is this?

ForensiFood is a full-stack web application that acts as a **forensic fraud detection system** for food delivery complaints. When a user submits a refund claim with a photo and description, ForensiFood's 4-layer AI pipeline analyzes the evidence and produces a **risk score (0-100)** — automatically approving legitimate claims and flagging or rejecting fraudulent ones.

Think of it as a lie detector, but for food photos.

---

## ✨ Key Features

### For Users
- 📸 **Submit claims** with photos (upload, camera snap, or guided AI verification)
- 🔍 **Transparent AI verdicts** — see exactly _why_ your claim was approved or flagged
- 💬 **AI Chat Support** — ask about your claim, upload additional proof, and get real-time help
- 🔐 **Secure auth** with JWT tokens and bcrypt password hashing

### For Admins
- 📊 **Real-time analytics dashboard** with live charts (pie, area, bar)
- 🧠 **1-click batch AI scanning** — analyze all pending claims at once
- 🔬 **Investigation Room** — deep-dive forensic view per case
- 👥 **Behavioral Radar** — user risk profiling & pattern visualization
- 💬 **Support oversight** — view/intervene in user chat conversations

### The AI Pipeline (4 Layers)

| Layer | What it does |
|-------|-------------|
| 🔬 **Image Forensics** | Error Level Analysis, EXIF metadata inspection, JPEG compression artifacts, clone detection |
| 🧠 **AI Vision** | Semantic consistency check ("says burnt pizza, image shows perfect pizza" → fraud), GAN detection, food quality assessment |
| 📊 **Behavioral Analysis** | Claim frequency, device fingerprinting, amount anomalies, temporal patterns |
| 🔗 **Hash Matching** | Perceptual hash (pHash) fingerprinting to catch reused/near-duplicate images across accounts |

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, TypeScript, TailwindCSS v4, Recharts, Lucide Icons |
| **Backend** | Node.js, Express.js |
| **Database** | SQLite (better-sqlite3) |
| **AI/ML** | Google Gemini API (multimodal vision + chat) |
| **Auth** | JWT + bcrypt |
| **Build** | Vite 6, Concurrently |

### Project Structure

```
forensifood/
├── src/              # React app entry point, types, global styles
│   ├── App.tsx       # Main app — routing, state management, auth
│   ├── types.ts      # TypeScript interfaces
│   └── index.tsx     # ReactDOM render
├── views/            # Page-level components
│   ├── Login.tsx     # Auth pages (login + register + landing page)
│   ├── Dashboard.tsx # Admin analytics dashboard
│   ├── UserDashboard.tsx  # User claim submission & history
│   ├── InvestigationRoom.tsx  # Per-case forensic deep-dive
│   ├── BehavioralRadar.tsx    # User behavior profiling
│   ├── AdminSupport.tsx       # Admin chat oversight
│   └── ...           # Contact, Privacy, Terms, Learn pages
├── components/       # Reusable UI components
│   ├── ChatWidget.tsx  # AI-powered chat support
│   ├── Sidebar.tsx     # Navigation sidebar
│   └── StatCard.tsx    # Dashboard stat cards
├── services/         # API service layer (frontend)
│   ├── authService.ts
│   ├── geminiService.ts
│   ├── complaintsService.ts
│   ├── chatService.ts
│   └── notificationService.ts
├── server/           # Express backend
│   ├── index.cjs     # Server entry point
│   ├── db.cjs        # SQLite database setup
│   └── routes/       # API route handlers
│       ├── auth.cjs
│       ├── complaints.cjs
│       ├── chat.cjs
│       └── notifications.cjs
├── index.html        # HTML entry point
├── vite.config.ts    # Vite build config
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- A **Google Gemini API key** — [get one free here](https://aistudio.google.com/app/apikey)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/SaquibNazeer/ForensiFood-AI.git
cd ForensiFood-AI

# 2. Install dependencies
npm install

# 3. Set up your API key
#    Create a .env.local file (or edit the existing one) and add:
echo "GEMINI_API_KEY=your_api_key_here" > .env.local

# 4. Start the app (runs both frontend + backend concurrently)
npm run dev
```

The app will be available at **http://localhost:5173** (frontend) with the API server running alongside.

### Default Admin Account

After first launch, register a new account — the first account created automatically gets admin privileges. Or check the database seed if one exists.

---

## 🎮 How It Works (User Journey)

```
1. Register/Login
       ↓
2. Submit a complaint
   • Upload a photo (or use camera / guided AI verification)
   • Describe the issue
   • Enter order details
       ↓
3. AI analyzes in ~2.5 seconds
   • 4-layer forensic pipeline runs
   • Risk score calculated (0-100)
       ↓
4. Verdict
   • 0-35  → Auto Approved  ✅
   • 36-74 → Flagged for Manual Review  ⚠️
   • 75-100 → Auto Rejected  🚫
       ↓
5. Appeal via AI Chat Support if needed
```

The **Enhanced AI Guided Verification** is the killer feature — a 3-step camera process with cryptographic overlays that makes faking evidence practically impossible. Users who follow it get near-instant approval.

---

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

---

## 📬 Contact

| | |
|---|---|
| **Developer** | Saquib Nazeer |
| **Email** | bhatsaakib505@gmail.com |
| **Portfolio** | [saquibb.me](https://saquibb.me) |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

> **ForensiFood AI — Because every fake claim hurts a real restaurant.** 🛡️
