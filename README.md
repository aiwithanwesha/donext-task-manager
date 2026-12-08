# ✦ DoNext — Smart Task Management

\<p align="center">   \<strong>Plan Better. Stay Focused. Get Things Done.\</strong> \</p>

\<p align="center">   A modern and responsive task management application designed to help you organize tasks, manage priorities, and stay productive. \</p>

\<p align="center">   \<a href="[https://donext-6f06e.web.app/](https://donext-6f06e.web.app/)">🌐 Live Demo\</a> •   \<a href="[https://github.com/aiwithanwesha](https://github.com/aiwithanwesha)">GitHub Profile\</a> \</p>

---

## 📌 About DoNext

**DoNext** is a smart task management web application built with React and Firebase. It provides a clean interface for managing daily tasks, tracking progress, and organizing work efficiently.

Users can create an account, manage personal tasks, set priorities and due dates, and access their task data through cloud synchronization.

## ✨ Features

- **User Authentication** — Sign up and log in using email and password.
- **Email Verification** — Verify email addresses before accessing task management features.
- **Password Recovery** — Reset forgotten passwords through email.
- **Task Management** — Create, edit, complete, and delete tasks.
- **Task Priorities** — Organize tasks by High, Medium, and Low priority.
- **Categories** — Separate tasks into Study, Personal, and Work.
- **Upcoming Tasks** — View upcoming deadlines using a calendar.
- **Dashboard Analytics** — Track task statistics and completion progress.
- **Drag & Drop** — Reorder tasks easily.
- **Real-time Cloud Sync** — Store and synchronize user-specific tasks with Firebase Firestore.
- **Dark & Light Mode** — Switch between themes.
- **Responsive Design** — Designed for desktop and mobile screens.

## 🛠️ Tech Stack

| Technology              | Purpose                       |
| ----------------------- | ----------------------------- |
| React.js                | Frontend library              |
| Vite                    | Development and build tool    |
| JavaScript              | Application logic             |
| CSS3                    | Styling and responsive layout |
| Firebase Authentication | User authentication           |
| Cloud Firestore         | Cloud database                |
| React Router            | Client-side routing           |
| dnd-kit                 | Drag and drop functionality   |
| Lucide React            | Icons                         |

## 📸 Live Application

**Try DoNext:** [https://donext-6f06e.web.app/](https://donext-6f06e.web.app/)

## 💻 Run Locally

Follow these steps to run the project on your computer.

**1. Clone the repository**

```bash
git clone https://github.com/aiwithanwesha/donext-task-manager.git
```

**2. Open the project folder**

```bash
cd donext-task-manager
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure Firebase**

Create a `.env.local` file in the project root and add your Firebase configuration using the environment variable names referenced in `src/firebase.js`.

You need to configure Firebase Authentication (Email/Password) and Cloud Firestore for the application to work correctly.

**5. Start the development server**

```bash
npm run dev
```

Open the local URL displayed in your terminal.

**6. Build for production**

```bash
npm run build
```

## 🔐 Security Notes

- Firebase configuration should be provided through environment variables.
- Never upload `.env.local` or other private environment files to GitHub.
- Firestore security rules should restrict users to accessing their own task data.

## 👩‍💻 Developer

**Anwesha Santra**

B.Tech — Computer Science & Engineering (AIML)

- GitHub: [@aiwithanwesha](https://github.com/aiwithanwesha)

---

\<p align="center">
&#x20; \<strong>Made with care by DoNext. ✦\</strong>
&#x20; \<br/>
&#x20; Crafted by Anwesha.
\</p>
