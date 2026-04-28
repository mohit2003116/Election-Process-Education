<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/vote.svg" alt="Vote Logo" width="80" height="80">
  <h1>IndiaElects</h1>
  <p><strong>Advanced Interactive Guide to the Indian Election System</strong></p>
  
  [![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge)](https://election-assistant-285554339358.us-central1.run.app)
  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![GCP](https://img.shields.io/badge/GCP-4285F4?style=for-the-badge&logo=google-cloud&logoColor=white)](https://cloud.google.com/run)
</div>

<br />

## 📖 About the Project

**IndiaElects** is a premium, interactive web application designed to educate citizens about the complex machinery of the Indian electoral process. Built with a modern dark-themed UI, the platform transforms dense political information into an engaging, gamified experience.

From understanding the **Notification of Election** to tracking **Counting & Results**, IndiaElects provides a comprehensive digital assistant for every Indian voter.

## ✨ Core Features

-   **🔐 Robust Authentication**: Secure Login/Signup system using local persistence, enabling personalized experiences.
-   **💬 AI Chat Assistant**: Intelligent floating chatbot that answers election FAQs and stores interaction history.
-   **📜 Interaction History**: A dedicated dashboard for logged-in users to review their past AI consultations.
-   **🕹️ Interactive Timeline**: A clean, minimalist visual roadmap of the election process with step-by-step navigation.
-   **🃏 Educational Flashcards**: High-performance interactive cards for learning essential electoral concepts (ECI, VVPAT, NOTA).
-   **🏆 Gamified Quiz**: Test your knowledge with a real-time scoring system and performance summary.
-   **🧪 Diagnostic Dashboard**: Built-in testing suite to validate application health and service reliability.
-   **🎨 Premium Dark UI**: A sophisticated dark theme using CSS variables, glassmorphism, and fluid micro-animations.

---

## 🏛️ Application Architecture

The application follows a modular architecture with centralized state management and dedicated service layers for data persistence.

```mermaid
graph TD
    subgraph UI_Layer [User Interface]
        App[App.jsx] --> Header[Header.jsx]
        App --> Views{Main Views}
        Views --> Home[HeroSection.jsx]
        Views --> Timeline[Timeline.jsx]
        Views --> Quiz[Quiz.jsx]
        Views --> History[History.jsx]
        Views --> Tests[TestSystem.jsx]
        App --> Chat[ChatAssistant.jsx]
    end

    subgraph Context_Layer [State Management]
        AuthCtx[AuthContext.jsx]
        ToastCtx[Toast.jsx]
    end

    subgraph Service_Layer [Persistence & Logic]
        AuthSvc[authService.js]
        DBSvc[dbService.js]
        AuthSvc --> LS[(LocalStorage)]
        DBSvc --> LS
    end

    UI_Layer --> Context_Layer
    Context_Layer --> Service_Layer
```

---

## 🛠️ Technology Stack

-   **Frontend**: React 19 + Vite
-   **Icons**: Lucide React
-   **Styling**: Pure CSS3 (Custom Design System, Variable-based Theming)
-   **Persistence**: Browser LocalStorage (Simulated Database)
-   **Deployment**: Google Cloud Run (Containerized with Docker & Nginx)

---

## 🚀 Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/mohit2003116/Election-Process-Education.git
   cd Election-Process-Education
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development**
   ```bash
   npm run dev
   ```

---

## ☁️ Deployment

The project is optimized for **Google Cloud Run**. It uses a multi-stage `Dockerfile` to build the React app and serve it via a secured Nginx instance.

```bash
# Set Project
gcloud config set project stone-album-480716-m7

# Deploy
gcloud run deploy election-assistant --source . --region us-central1 --allow-unauthenticated
```

---

<div align="center">
  <p>Created with ❤️ for the Indian Democracy</p>
</div>
