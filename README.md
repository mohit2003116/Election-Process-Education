<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/vote.svg" alt="Vote Logo" width="80" height="80">
  <h1>Understand the World's Largest Democracy</h1>
  <p><strong>Your Interactive Guide to the Indian Election System</strong></p>
</div>

<br />

## 📖 About the Project

This is an interactive, visually engaging web application designed to help users navigate and comprehend the complex, fascinating machinery of the Indian electoral process. Designed with modern UI/UX principles, the application serves as an "Election Assistant" that breaks down dense political processes into digestible, gamified, and easy-to-understand modules.

Whether you're a first-time voter learning how to register, or a citizen brushing up on the Model Code of Conduct, this platform provides an immersive educational experience.

## ✨ Features

- **Interactive Timeline**: A scrollable, step-by-step visual roadmap outlining the complete election process, from the Notification of Election down to Counting & Results.
- **Flashcard Carousel**: Flippable interactive cards for bite-sized learning of essential concepts (e.g., ECI, VVPAT, NOTA).
- **Interactive Quiz**: Gamified learning module with dynamic scoring, instant feedback, and a final performance summary.
- **AI Chat Assistant**: A floating chatbot interface simulating an AI assistant that answers common FAQs regarding voting age, registration, and EVMs.
- **Premium Aesthetics**: Built with Vanilla CSS utilizing a sleek dark mode, vibrant Indian tricolor accents, glassmorphic UI elements, and fluid micro-animations.

---

## 🏛️ The Election Process Timeline

Below is a visual representation of the core election timeline taught within the app:

```mermaid
graph TD
    A([1. Notification of Election]) --> B([2. Filing of Nominations])
    B --> C([3. Scrutiny & Withdrawal])
    C --> D([4. Campaigning Phase])
    D --> E([5. Polling Day])
    E --> F([6. Counting & Results])

    style A fill:#FF9933,stroke:#fff,stroke-width:2px,color:#000
    style B fill:#FFB870,stroke:#fff,stroke-width:2px,color:#000
    style C fill:#FFFFFF,stroke:#aaa,stroke-width:2px,color:#000
    style D fill:#A2D9A2,stroke:#fff,stroke-width:2px,color:#000
    style E fill:#138808,stroke:#fff,stroke-width:2px,color:#fff
    style F fill:#000080,stroke:#fff,stroke-width:2px,color:#fff
```

---

## 🏗️ Application Architecture

The project is built as a React Single Page Application (SPA) driven by Vite. It uses conditional rendering to seamlessly swap views while maintaining a persistent Chat Assistant and Header.

```mermaid
graph TD
    App[App.jsx <br/> State: activeTab] --> Header[Header.jsx <br/> Navigation]
    App --> MainContent((Main Render View))
    App --> Chat[ChatAssistant.jsx <br/> Floating Chatbot]

    MainContent -. activeTab === 'home' .-> Hero[HeroSection.jsx]
    MainContent -. activeTab === 'process' .-> Timeline[Timeline.jsx]
    MainContent -. activeTab === 'learn' .-> Flashcards[FlashcardCarousel.jsx]
    MainContent -. activeTab === 'quiz' .-> Quiz[Quiz.jsx]
```

---

## 🛠️ Technology Stack

- **Core**: React.js 19
- **Build Tool**: Vite
- **Styling**: Vanilla CSS (Glassmorphism, CSS Variables, Animations)
- **Icons**: Lucide React
- **Deployment**: Google Cloud Run (Containerized with Docker)

---

## 🚀 Local Development

Follow these steps to run the application on your local machine:

1. **Clone the repository**
   ```bash
   git clone https://github.com/mohit2003116/Understand-the-World-s-Largest-Democracy.git
   cd Understand-the-World-s-Largest-Democracy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   *The app will be available at `http://localhost:5173`*

---

## ☁️ Production Deployment (Google Cloud Run)

This project includes a `Dockerfile` and `nginx.conf` optimized for high-performance static serving via Nginx. 

To deploy to Google Cloud Run:
```bash
# 1. Authenticate with Google Cloud
gcloud auth login

# 2. Set your Google Cloud Project
gcloud config set project YOUR_PROJECT_ID

# 3. Deploy the application using Cloud Run source deploy
gcloud run deploy election-assistant --source . --port 8080 --allow-unauthenticated
```
