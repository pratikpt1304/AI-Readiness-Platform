# DOAP — AI Readiness & Campus Placement Platform 🎓⚡

> **An intelligent, end-to-end placement readiness and assessment ecosystem connecting students, universities, and recruitment drives.**

[![Live Web App](https://img.shields.io/badge/Live%20Platform-doap--1304.web.app-brightgreen?style=for-the-badge&logo=google-chrome)](https://doap-1304.web.app)
[![React 19](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%26%20Firestore-FFCA28?style=for-the-badge&logo=firebase)](https://firebase.google.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

---

## 🌐 Live Deployment

- **Production URL**: [https://doap-1304.web.app](https://doap-1304.web.app)
- **Firebase Project**: `doap-1304`
- **Hosting**: Firebase Global Edge CDN with zero-trust HTTP security headers

---

## 📌 Executive Summary

**DOAP (Degree Outcome & Placement Readiness)** is an institutional SaaS platform engineered to solve the campus recruitment gap. It replaces disconnected tools (Google Forms, basic quiz portals, external coding sandboxes) with a unified, proctored, and data-driven ecosystem.

### Core Value Pillars:
1. **Accurate Assessment**: Confidence-tagged assessments (Sure, Educated Guess, Pure Guess) with a 24-hour delayed reveal to prevent cheating.
2. **True Coding Evaluation**: Live compiler & execution engine for JavaScript, Python 3, Java 17, and C++ 20 with real syntax checking, edge-case test runners, and anti-cheat fullscreen locking.
3. **AI Mock Interviews**: Multi-stage conversational AI interviews with real-time feedback, transcripts, and scorecards.
4. **Real-Time College Administration**: College-wide analytics, live student progress tracking, question repositories, and CSV export.

---

## ✨ Features Deep-Dive

### 👨‍🎓 Student Portal
- **Dashboard**: Live Readiness Score ring, practice streaks, quick stats, AI recommendations, and upcoming drives.
- **Coding Practice Hub**:
  - Fullscreen proctored environment with exit violation counters.
  - Multi-language support (`JavaScript`, `Python 3`, `Java 17`, `C++ 20`).
  - Genuine client-side syntax validator that catches unbalanced delimiters, illegal tokens, missing colons, and runtime errors.
  - Sample test case runner + full test evaluation with detailed diffs (`Your Output` vs `Expected Output`).
  - Automatic persistence to Cloud Firestore student activity logs.
- **Practice Lab**: 6-step interactive practice wizard (Subject → Topic → Difficulty → Configuration → Fullscreen Proctored Mode → Detailed Analytics).
- **Assessment Flow**:
  - Timed exams with live camera/fullscreen proctoring checks.
  - Confidence tracking per question.
  - Instant submission with comprehensive score breakdown.
- **AI Interview System**: Interactive scenario-based mock interviews with speech support, stage transitions, and AI feedback reports.
- **Profile & Dynamic Skills**:
  - Direct Firestore-synced profile with editable details.
  - Tag management: Add custom skills or one-click quick add chips (`+ Python`, `+ Java`, `+ DSA`, `+ SQL`, `+ React`).
  - Self-service **Change Password** modal integrated with Firebase Authentication.
- **Dark / Light Mode**: Seamless theme switching with high-contrast, accessibility-tested palettes.

---

### 🛡️ College & Admin Management Console
- **Analytics Dashboard**: Real-time stats on registered students, active tests, attempt completion rates, average scores, and monthly growth charts.
- **Live Student Directory**:
  - Real-time Firestore sync with zero mock/fake records.
  - Student Detail Modal: Full profile card, placement readiness level, assessment counts, and contact information.
  - Quick student manual enrollment (`+ Add Real Student`).
  - Instant roster export to CSV format with a single click.
- **Question Bank**:
  - Centralized repository of technical questions categorized by subject (`DSA`, `OOPS`, `DBMS`, `OS`, `Networks`, `Aptitude`).
  - Add real questions modal with option types, explanation fields, and difficulty levels.
  - Empty state with bulk import and CSV export support.
- **PDF-to-Assessment Engine**: Upload campus test papers or question sheets (PDF) and extract structured digital assessments.
- **Proctoring Monitor**: Real-time anomaly detection, tab-switching alerts, camera presence tracking, and integrity flags.
- **Seamless Role Switcher**: Master Admin (`thoratpratik2323@gmail.com`) can toggle between Admin Console and Student View instantly from the sidebar.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend Framework** | React 19, TypeScript 5.7 |
| **Build Tooling** | Vite 8, Rolldown engine |
| **Styling & Design System** | Tailwind CSS v4 (`@tailwindcss/vite`), Custom Sage & Earth Palette |
| **Icons & Visuals** | Lucide React |
| **Data Visualizations** | Recharts (Responsive bar & line charts) |
| **Backend & Database** | Google Cloud Firestore (Document store + subcollections) |
| **Authentication** | Firebase Auth (Email/Password, Token-based authorization) |
| **Security Rules** | Cloud Firestore Security Rules v2 with role validation |
| **Hosting & CDN** | Firebase Hosting with strict Content Security Policies |

---

## 📁 Project Architecture

```
AI Readiness Platform Design/
├── public/
│   ├── favicon.png
│   ├── logo.png
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── navigation/
│   │   │   ├── Sidebar.tsx          # Dual-role responsive sidebar & switcher
│   │   │   └── TopNav.tsx           # Alternative top navigation
│   │   └── ui/
│   │       └── index.tsx            # Design system (Card, Button, Badge, Modal, etc.)
│   ├── context/
│   │   └── UserContext.tsx          # Firebase Auth, Profile state & Firestore sync
│   ├── data/
│   │   ├── mockData.ts              # Problem descriptions & starter code templates
│   │   ├── readiness.ts             # Weighted readiness score calculation formulas
│   │   ├── userActivityService.ts   # Firestore activity & submission services
│   │   └── userNotifications.ts     # User notification store
│   ├── screens/
│   │   ├── admin/
│   │   │   ├── AdminDashboard.tsx   # Live metrics, growth charts & summary
│   │   │   ├── AdminScreens.tsx     # Student roster, Question Bank, Proctoring
│   │   │   └── AdminWorkflows.tsx   # PDF assessment parser, Admin coding tests
│   │   ├── auth/
│   │   │   └── LoginScreen.tsx      # Secure sign-in & enrollment
│   │   └── student/
│   │       ├── AssessmentFlow.tsx   # Timed, proctored testing engine
│   │       ├── CodingHub.tsx        # In-browser DSA code editor & evaluator
│   │       ├── Dashboard.tsx        # Student home with KPIs & streak counters
│   │       ├── InterviewSystem.tsx  # Multi-stage AI mock interviews
│   │       ├── OtherScreens.tsx     # Profile, Skills, Password, Settings
│   │       └── PracticeLab.tsx      # Adaptive self-paced practice drills
│   ├── firebase.ts                  # Firebase SDK initialization
│   ├── index.css                    # Tailwind CSS v4 styling & theme overrides
│   ├── main.tsx                     # React application entrypoint
│   └── App.tsx                      # Root router, role controller & search
├── firebase.json                    # Hosting, headers, rewrites & rules config
├── firestore.rules                  # Firestore security rules v2
├── package.json                     # Dependencies & build scripts
├── vite.config.ts                   # Vite configuration
└── README.md                        # Documentation
```

---

## 🔒 Security & Data Guardrails

1. **Role-Based Access Control (RBAC)**:
   - Security Rules v2 verifies `isAdmin()` directly against master admin credentials (`thoratpratik2323@gmail.com`) and Firestore roles.
   - Non-admin users are strictly prevented from escalating privileges or modifying other users' profiles.
2. **Proctored Fullscreen Enforcement**:
   - `FullscreenLock` monitors `fullscreenchange` events during live coding or tests.
   - Any window switch or exit event increments violation counters in session state.
3. **Client-Side Sandbox Evaluation**:
   - JavaScript execution runs in an isolated wrapper with error traps.
   - Python code undergoes lexical parsing, stack matching, and syntax checking before testing against edge-case fixtures.

---

## 🚀 Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org) (v18 or higher recommended)
- `npm` or `pnpm`
- [Firebase CLI](https://firebase.google.com/docs/cli) (optional, for deployment)

### 1. Clone the Repository
```bash
git clone https://github.com/thoratpratik2323-hue/AI-Readiness-Platform.git
cd AI-Readiness-Platform
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173` (or the port indicated in terminal).

### 4. Build for Production
```bash
npm run build
```
Generates an optimized bundle in `./dist`.

### 5. Deploy to Firebase
```bash
firebase deploy
```
Deploys both Cloud Firestore Security Rules and Hosting to production.

---

## 🤝 Contributing & License

Contributions, bug reports, and feature suggestions are welcome.
This project is licensed under the [MIT License](LICENSE).

---

*Developed with ❤️ for academic institutions, educators, and aspiring software engineers.*
