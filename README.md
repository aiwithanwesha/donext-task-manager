<!-- ==================== HEADER ==================== -->
<div align="center">

 <!-- Animated Wave Header -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12,14,18&height=200&section=header&text=%E2%9C%A6%20DoNext&fontSize=35&fontColor=ffffff&animation=fadeIn&fontAlignY=30&desc=Plan%20Better.%20Stay%20Focused.%20Get%20Things%20Done.&descAlignY=52&descSize=18" width="100%" alt="DoNext Header Banner" />

  <!-- Typing Tagline -->
  <a href="https://donext-6f06e.web.app/">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&duration=2800&pause=900&color=7655E8&center=true&vCenter=true&width=680&lines=Smart+Cloud-Synced+Task+Management;Drag+%26+Drop+Priorities+in+Real+Time;Track+Productivity+with+Visual+Analytics" alt="Typing SVG" />
  </a>

  <br />

  <!-- Action CTA Buttons -->
  <p align="center">
    <a href="https://donext-6f06e.web.app/">
      <img src="https://img.shields.io/badge/🚀_LIVE_DEMO-Launch_DoNext-7655E8?style=for-the-badge&logoColor=white" alt="Live Demo" />
    </a>
    &nbsp;
    <a href="https://github.com/aiwithanwesha/donext-task-manager/stargazers">
      <img src="https://img.shields.io/github/stars/aiwithanwesha/donext-task-manager?style=for-the-badge&color=FFCA28&logo=github" alt="Stars" />
    </a>
    &nbsp;
    <a href="https://github.com/aiwithanwesha/donext-task-manager/issues">
      <img src="https://img.shields.io/badge/🐞_REPORT_ISSUE-Feedback-24292e?style=for-the-badge&logo=github" alt="Report Issue" />
    </a>
  </p>

  <!-- Tech Stack Pills -->
  <p align="center">
    <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Firebase-039BE5?style=for-the-badge&logo=Firebase&logoColor=white" alt="Firebase" />
    <img src="https://img.shields.io/badge/dnd--kit-6E56CF?style=for-the-badge" alt="dnd-kit" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  </p>

<!-- Quick Jump Nav -->
<p align="center">
  <a href="#live-showcase">📸 Showcase</a> •
  <a href="#overview">✦ Overview</a> •
  <a href="#key-features">✨ Features</a> •
  <a href="#tech-stack">🛠️ Tech Stack</a> •
  <a href="#project-architecture">📂 Architecture</a> •
  <a href="#security">🔐 Security</a>
</p>

</div>

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12,14,18&height=2" width="100%" />

<br />

<!-- ==================== LIVE SHOWCASE (SCREENSHOTS) ==================== -->
## 📸 Live Showcase
<a id="live-showcase"></a>
<div align="center">
  <a href="https://donext-6f06e.web.app/">
    <!-- 1. Main Hero Screenshot -->
    <img src="./screenshots/hero-dashboard.jpg" alt="DoNext Main Dashboard" width="92%" />
  </a>
  <p><sub><b>Main Productivity Dashboard</b> — Real-time task tracking, priority badges, and completion analytics.</sub></p>
</div>

<br />

<table>
  <tr>
    <td width="50%" align="center">
      <!-- 2. Calendar / Analytics Screenshot -->
      <img src="./screenshots/calendar-analytics.jpg" alt="Upcoming Calendar & Stats" width="100%" />
      <br />
      <sub><b>📅 Upcoming Calendar & Stats</b> — Organize deadlines by date.</sub>
    </td>
    <td width="50%" align="center">
      <!-- 3. Drag & Drop / Task Modal Screenshot -->
      <img src="./screenshots/drag-drop.jpg" alt="Drag and Drop Reordering" width="100%" />
      <br />
      <sub><b>🖱️ Drag & Drop Workflow</b> — Smooth task prioritization with <code>dnd-kit</code>.</sub>
    </td>
  </tr>
</table>

<details>
<summary><b>🌓 Click to Compare Light Mode vs. Dark Mode</b></summary>
<br />
<table>
  <tr>
    <td width="50%" align="center">
      <img src="./screenshots/hero-dashboard.jpg" alt="Dark Mode" width="100%" />
      <br />
      <sub><b>🌙 Dark Theme</b></sub>
    </td>
    <td width="50%" align="center">
      <!-- 4. Light Mode Screenshot -->
      <img src="./screenshots/theme-light.jpg" alt="Light Mode" width="100%" />
      <br />
      <sub><b>☀️ Light Theme</b></sub>
    </td>
  </tr>
</table>
</details>

<br />

## ✦ Overview
<a id="overview"></a>
**DoNext** is a sleek, responsive, and cloud-synced task management web application built to transform chaotic daily to-do lists into structured, achievable goals.

Powered by **React 19** and **Firebase**, every task, priority change, and completion metric syncs securely in real time—making it an ideal companion for students, developers, and busy professionals.

---

## ✨ Key Features
<a id="key-features"></a>
<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🔐 Secure Authentication</h3>
      Complete user auth flow via Firebase—featuring email/password sign-in, registration, email verification, and password recovery.
    </td>
    <td width="50%" valign="top">
      <h3>☁️ Real-Time Cloud Sync</h3>
      Backed by Cloud Firestore so user-specific tasks stay updated instantaneously across sessions.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>📝 Smart Task Management</h3>
      Create, edit, complete, categorize, and delete tasks with custom due dates and instant filtering.
    </td>
    <td width="50%" valign="top">
      <h3>📊 Productivity Dashboard</h3>
      Monitor task statistics, completion rates, and category-wise progress at a glance.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>📅 Upcoming Calendar</h3>
      Visualize upcoming deadlines and organize schedules cleanly by date.
    </td>
    <td width="50%" valign="top">
      <h3>🎯 Priority Management</h3>
      Triage workloads effortlessly with color-coded <b>High</b>, <b>Medium</b>, and <b>Low</b> priority tags.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🖱️ Drag & Drop Sorting</h3>
      Intuitive, accessible drag-and-drop task reordering powered by <code>dnd-kit</code>.
    </td>
    <td width="50%" valign="top">
      <h3>🌓 Dark & Light Themes</h3>
      One-click theme switcher tailored for both bright workspaces and late-night focus sessions.
    </td>
  </tr>
</table>

---

## 🛠️ Tech Stack
<a id="tech-stack"></a>
| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **UI Library** | ![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black) **React 19** | Component-based frontend architecture |
| **Build Tool** | ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) **Vite** | Ultra-fast HMR dev server & production bundler |
| **Routing** | ![React Router](https://img.shields.io/badge/React_Router-CA4245?style=flat-square&logo=reactrouter&logoColor=white) **React Router** | Seamless SPA navigation & route protection |
| **Drag & Drop** | ![dnd-kit](https://img.shields.io/badge/dnd--kit-6E56CF?style=flat-square) **dnd-kit** | Modern, lightweight drag-and-drop interactions |
| **Icons & Styling** | ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) **CSS3 & Lucide** | Responsive layouts & crisp vector iconography |
| **Backend & DB** | ![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black) **Auth & Firestore** | Authentication, real-time NoSQL DB & hosting |

---

## 📂 Project Architecture
<a id="project-architecture"></a>
```text
donext-task-manager/
├── public/                     # Static assets & favicon
├── screenshots/                # README preview images
│   ├── hero-dashboard.jpg
│   ├── calendar-analytics.jpg
│   ├── drag-drop.jpg
│   └── theme-light.jpg
├── src/
│   ├── components/             # Reusable UI components
│   ├── pages/                  # Application route pages
│   ├── context/                # Auth & Theme state providers
│   ├── firebase.js             # Firebase SDK initialization
│   ├── App.jsx                 # Main router & layout wrapper
│   └── main.jsx                # React DOM entry point
├── .env.local                  # Firebase credentials (git-ignored)
└── package.json                # Dependencies & scripts
```
<!-- ==================== SECURITY ==================== -->
<a id="security"></a>
## 🔐 Security

DoNext leverages Firebase services to ensure secure authentication and isolated user data:

- **Firebase Authentication:** Manages user identity, email verification, and password recovery.
- **Firestore Security Rules:** Enforces database access control so users can only read and write their own tasks.
- **UID Data Isolation:** Task documents are strictly partitioned by each user's unique Firebase UID.
- **Environment Protection:** `.env.local` is excluded via `.gitignore` so API keys and sensitive configurations are never committed to GitHub.

---

<!-- ==================== FUTURE ENHANCEMENTS ==================== -->
<a id="future-enhancements"></a>
## 🔮 Future Enhancements

- 🔔 Smart task reminders and push notifications
- 📈 Advanced weekly and monthly productivity reports
- 🔍 Enhanced multi-filter and keyword task search
- 📱 Progressive Web App (PWA) support for mobile devices
- 📤 Task export (CSV / JSON) and backup functionality

<!-- ==================== FOOTER ==================== -->

<div align="center">
  <img
  src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12,14,18&height=180&section=footer&text=%E2%9C%A6%20Made%20with%20care%20by%20DoNext%20-%20Crafted%20by%20Anwesha&fontSize=12&fontColor=ffffff&fontAlignY=75&animation=fadeIn"
  width="100%"
  alt="DoNext Footer Banner"
/>
</div>
