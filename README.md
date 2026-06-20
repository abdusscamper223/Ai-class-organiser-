# 🌌 Nova Academy: Interactive Learning Platform

> A futuristic, high-fidelity classes website and curriculum organizer for students, built on React 19, Vite, Three.js, and GSAP. 

[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![Three.js](https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org)
[![GSAP](https://img.shields.io/badge/GSAP-green?style=for-the-badge&logo=greensock&logoColor=white)](https://gsap.com)
[![Lucide](https://img.shields.io/badge/Icons-Lucide-neon?style=for-the-badge)](https://lucide.dev)

---

## 🌌 Platform Overview
**Nova Academy** merges cybernetic design aesthetics with automated curriculum management. The platform is designed to guide students through course discoveries, skills diagnostics, and automated timetable calibration.

- **Live Preview URL**: [http://localhost:5173/](http://localhost:5173/)
- **Repository Remote**: [abdusscamper223/Ai-class-organiser-](https://github.com/abdusscamper223/Ai-class-organiser-)

---

## 🚀 Key Cybernetic Features

### 1. Interactive 3D Background Core
* **Tech**: React Three Fiber & Drei (Three.js wrapper).
* **Behavior**: Renders a floating, glowing 3D wireframe dodecahedron and rotating subject nodes (Coding, Science, Mathematics, Literature) against a deep particle nebula.
* **Interactive Sway**: Tracks cursor sways across the screen, sways the entire 3D nebula smoothly, and opens course categories upon node clicks.

### 2. AI Study Counselor Chat
* **Behavior**: A simulated conversational study advisor that gathers student details (grade level, focus interest, weekly hours commit) to output a customized week-by-week syllabus timeline and list recommended classes.

### 3. Smart Timetable Scheduler
* **Behavior**: Features a grid timetable organizer (Monday to Friday). 
* **Overlaps Checker**: Detects overlapping times and alerts users with glowing warn banners.
* **Auto-Calibrate**: Integrates a single-click resolver that deselects conflicting blocks and optimizes selected lectures.

### 4. Diagnostic Quiz Hub
* **Behavior**: Real-time diagnostic quizzes for Mathematics and Coding. Tracks accuracy, visualizes sub-skills on animated SVG gauges, and suggests targeted classes to fill gaps.

### 5. Spotlight Chrome Typography
* **Behavior**: Integrates custom coordinates tracking on pointer move. Hovering the title transforms the words into polished liquid chrome, reflecting light from a metallic radial spotlight directly at your cursor.

---

## 📁 Codebase Directory Hierarchy

```text
├── public/                 # Static asset definitions (icons, favicon)
├── src/
│   ├── assets/             # Global vector graphics and images
│   ├── components/         # Interactive UI components
│   │   ├── AiCounselor.jsx       # Chatbot dialog and timelines
│   │   ├── CourseCatalog.jsx     # Filtering grid and drawer modals
│   │   ├── Hero3D.jsx            # Three.js canvas mouse sways
│   │   ├── QuizHub.jsx           # Diagnostic test scoring gauges
│   │   └── TimetableBuilder.jsx  # Timetable block placement and warnings
│   ├── App.jsx             # Main layout, custom cursor, GSAP triggers
│   ├── index.css           # Custom variables and typography systems
│   └── main.jsx            # DOM renderer mounting React
├── package.json            # NPM configuration details
└── vite.config.js          # Vite bundler parameters
```

---

## 🎨 Aesthetics & Color Palette

The interface runs on a dark glassmorphic design system using pure Vanilla CSS tokens defined in `src/index.css`:

| Token | Hex Value | Application |
| :--- | :--- | :--- |
| `bg-main` | `#06060c` | Primary deep space base background |
| `bg-sec` | `#0d0d1e` | Panel and overlay canvas base |
| `neon-cyan` | `#00f2fe` | Accent glows, Coding tag badge |
| `neon-purple` | `#9d4edd` | Timeline line, Science tag badge |
| `neon-amber` | `#ff9e00` | Optimizer success, Math tag badge |
| `neon-pink` | `#ff007f` | Cursor focus ring, Literature badge |

---

## ⚙️ Developer Guide

### Prerequisites
- Node.js (v18+ recommended)
- Git

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/abdusscamper223/Ai-class-organiser-.git
   cd Ai-class-organiser-
   ```
2. Install the node packages:
   ```bash
   npm install --legacy-peer-deps
   ```

### Command Console
- Run development server (Vite):
  ```bash
  npm run dev
  ```
- Build production bundle:
  ```bash
  npm run build
  ```
- Preview production build locally:
  ```bash
  npm run preview
  ```
