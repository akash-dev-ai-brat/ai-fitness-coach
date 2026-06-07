<div align="center">

<img src="assets/demo.gif" alt="AI Fitness Coach Demo" width="800"/>

# 🏋️ AI Fitness Coach

### Real-time Pose Detection, Rep Counting & Workout Tracking — Full Stack Web App

[![React](https://img.shields.io/badge/React-Vite-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![MediaPipe](https://img.shields.io/badge/Google-MediaPipe-4285F4?style=flat&logo=google&logoColor=white)](https://mediapipe.dev)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?style=flat&logo=supabase&logoColor=white)](https://supabase.com)
[![Vercel](https://img.shields.io/badge/Deployed-Vercel-000000?style=flat&logo=vercel&logoColor=white)](https://vercel.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**AI Fitness Coach** is a full-stack web application that uses your device camera and Google MediaPipe's pose estimation model to detect body landmarks in real time, count exercise reps automatically, and save your workout history — all in the browser, with no backend ML server needed.

[🚀 Live Demo](https://ai-fitness-coach.vercel.app) · [Report Bug](https://github.com/akash-dev-ai-brat/ai-fitness-coach/issues) · [Request Feature](https://github.com/akash-dev-ai-brat/ai-fitness-coach/issues)

</div>

---

## 📌 Table of Contents
- [About the Project](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [How It Works](#how-it-works)
- [Screenshots](#screenshots)
- [Future Improvements](#future-improvements)

---

## 🎯 About the Project <a name="about"></a>

Most AI fitness apps require expensive hardware or cloud-dependent processing. AI Fitness Coach runs entirely in the browser using WebAssembly-compiled MediaPipe — meaning **zero latency, full privacy, and no GPU server costs**.

It's a complete production-grade full-stack application: React/Vite frontend with real-time computer vision, Supabase for authentication and workout history storage, and deployed on Vercel.

---

## ✨ Features <a name="features"></a>

- 🎯 **Real-time pose detection** — 33-landmark body skeleton overlaid on live webcam feed
- 🔢 **Automatic rep counting** — angle-based joint analysis for squats, push-ups, and curls
- 🔐 **User authentication** — Supabase Auth with email/password signup and login
- 💾 **Workout history** — each session's reps, duration, and exercise type saved to Supabase DB
- 📊 **Progress dashboard** — visualize workout trends over time
- 📱 **Responsive design** — works on desktop and mobile browsers

---

## 🛠️ Tech Stack <a name="tech-stack"></a>

| Layer | Technology |
|-------|-----------|
| Frontend Framework | React 18 + Vite |
| Styling | Tailwind CSS |
| Pose Estimation | Google MediaPipe Pose (WASM) |
| Authentication | Supabase Auth |
| Database | Supabase (PostgreSQL) |
| Deployment | Vercel |
| Language | JavaScript (ES2022) |

---

## 🏗️ Architecture <a name="architecture"></a>

```
Browser (Client-Side Only for ML)
├── React + Vite (UI Layer)
├── MediaPipe Pose (WASM) — runs in browser, no server needed
│     └── 33 landmarks → Joint Angle Analysis → Rep Counter
└── Supabase JS SDK
      ├── Auth → User sessions
      └── PostgreSQL → Workout logs

Supabase Cloud (Backend-as-a-Service)
├── Authentication service
├── PostgreSQL database
└── Row-Level Security (RLS) policies
```

---

## 📁 Project Structure <a name="project-structure"></a>

```
ai-fitness-coach/
├── src/
│   ├── components/
│   │   ├── Camera.jsx          # Webcam feed + MediaPipe canvas overlay
│   │   ├── RepCounter.jsx      # Rep counting logic + display
│   │   ├── WorkoutHistory.jsx  # Past sessions dashboard
│   │   └── Auth/               # Login + Signup components
│   ├── hooks/
│   │   ├── usePose.js          # MediaPipe pose detection hook
│   │   └── useRepCounter.js    # Angle-based rep counting logic
│   ├── lib/
│   │   └── supabase.js         # Supabase client configuration
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Workout.jsx
│   │   └── Dashboard.jsx
│   └── main.jsx
├── public/
├── .env.example                # Supabase URL & anon key template
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

---

## 🚀 Quick Start <a name="quick-start"></a>

**Prerequisites:** Node.js 18+, a Supabase account (free tier works)

**1. Clone the repository**
```bash
git clone https://github.com/akash-dev-ai-brat/ai-fitness-coach.git
cd ai-fitness-coach
```

**2. Set up environment variables**
```bash
cp .env.example .env
# Fill in your Supabase URL and anon key
```

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

**3. Install dependencies**
```bash
npm install
```

**4. Start the development server**
```bash
npm run dev
```

Open `http://localhost:5173` — allow camera access when prompted.

---

## ⚙️ How It Works <a name="how-it-works"></a>

```
Webcam Stream
     │
     ▼
MediaPipe Pose (WASM in Browser)
     │
     ▼
33 Body Landmarks (x, y, z, visibility)
     │
     ▼
Joint Angle Calculation
  e.g., Squat: hip–knee–ankle angle
        Push-up: shoulder–elbow–wrist angle
     │
     ▼
Threshold Crossing Detection → Rep Count++
     │
     ▼
Canvas Overlay (skeleton drawn on video)
     │
     ▼
On session end → Supabase INSERT (reps, duration, exercise)
```

---

## 📸 Screenshots <a name="screenshots"></a>


---

## 🔮 Future Improvements <a name="future-improvements"></a>

- [ ] Add more exercises (deadlifts, pull-ups, lunges)
- [ ] Form correction feedback (detect bad posture angles)
- [ ] AI-generated workout recommendations based on history
- [ ] Social features — share workout streaks

---

<div align="center">
  Made with ❤️ by <a href="https://github.com/akash-dev-ai-brat">Akash Nath</a> · 
  <a href="https://www.linkedin.com/in/akash-nath-5aa816293/">LinkedIn</a> ·
  <a href="https://ai-fitness-coach.vercel.app">Live Demo</a>
</div>
