<div align="center">

# FloraGuard AI — Smart Farming System

**AI-powered plant disease detection with real-time diagnosis and treatment recommendations**

![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?style=flat&logo=google&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)

</div>

---

## Overview

FloraGuard AI is a web application that helps farmers and gardeners identify plant diseases through AI-powered image analysis. Simply upload or capture a photo of an affected plant leaf to get instant disease diagnosis, treatment recommendations, and prevention tips.

### Features

- **AI Disease Detection** — Upload plant images for instant disease identification using machine learning
- **Multilingual Support** — Available in English, Hindi, and Telugu
- **Voice Assistance** — Text-to-speech for treatment recommendations
- **Disease History** — Track your previous scans and results
- **Treatment Guide** — Detailed treatment steps and prevention tips for common plant diseases
- **Admin Dashboard** — Manage users and view analytics
- **Responsive Design** — Works on desktop and mobile devices

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Vite 6 |
| UI | Tailwind CSS, Lucide Icons |
| AI | Google Gemini AI (`@google/genai`) |
| Charts | Recharts |
| Backend | Vercel Serverless Functions |

## Getting Started

### Prerequisites

- Node.js 18+
- Google Gemini API key ([Get one here](https://aistudio.google.com/apikey))

### Installation

```bash
# Clone the repository
git clone https://github.com/EShahina/Plant_disease_detect.git
cd Plant_disease_detect

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## Project Structure

```
├── App.tsx              # Main application with tab navigation
├── Scanner.tsx          # Camera/file upload for plant images
├── AnalysisView.tsx     # Disease analysis results display
├── Dashboard.tsx        # Analytics and statistics
├── EnvironmentMonitor.tsx # Environmental data monitoring
├── NotificationCenter.tsx # User notifications
├── geminiService.ts     # Gemini AI integration
├── types.ts             # TypeScript type definitions
├── index.tsx            # React entry point
├── index.html           # Vite SPA entry
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

https://v0-plant-disease-detection-git-main-23091a05k1-9254s-projects.vercel.app/
---

<div align="center">

Built for agricultural AI research at RGMCET

</div>
