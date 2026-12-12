# Terra-Logic Command

Terra-Logic is an advanced, AI-driven precision farming dashboard. Built with Next.js and Three.js, it provides an interactive 3D field map to monitor soil health, automate irrigation through the "Anti-Gravity" protocol, and use Gemini 3 Flash to detect crop diseases via image upload.

Deployment link : https://resume-orbiter-dk5iujnqv-mind-mesh10.vercel.app

## Features

- **Interactive 3D Field Map:** Powered by Three.js (`@react-three/fiber`), visualize your farm sectors in real-time. Block heights indicate nitrogen density, while colors represent moisture deficits.
- **Simulated Real-Time IoT Data:** API routes stream mock sensor data (moisture, nitrogen) directly to the dashboard.
- **Anti-Gravity Protocol:** An autonomous agent that monitors weather forecasts and preemptively shuts off irrigation if rain is predicted, conserving water.
- **Gemini AI Integration:** Upload crop images to the AI backend. It detects pests/diseases and highlights affected GPS coordinates directly on the 3D map.
- **Smart Sprinkler Automation:** Terminal-style logs track automation scripts that engage when moisture falls below critical thresholds.

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS, Framer Motion
- **3D Graphics:** Three.js, React Three Fiber, React Three Drei
- **AI Integration:** Google Gen AI SDK (Gemini 3 Flash)
- **Icons:** Lucide React

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env.local` file in the root and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

1. Push your code to a GitHub repository.
2. Import the project into Vercel.
3. Add the `GEMINI_API_KEY` to the Environment Variables section in Vercel's deployment settings.
4. Deploy! Vercel will automatically detect the Next.js framework and handle the build process.
