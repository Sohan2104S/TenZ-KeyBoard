# TenZ-Keyboard (Wooting 80HE Landing Page)

Welcome to the **TenZ-Keyboard** repository! This project is a hyper-premium, cinematic scrollytelling landing page engineered explicitly for the **Wooting 80HE TenZ Takeover**.

Designed with an Apple-level editorial focus, it merges a 300-frame exploding hardware sequence perfectly synchronized with slick scroll-linked typography to create an Awwwards-level interactive scrolling experience.

## ✨ Key Features
- **Scroll-Linked HTML5 Canvas**: Efficiently preloads and dynamically scales a 300-frame image sequence linked gracefully to your scroll position.
- **Cinematic Typography Flow**: Utilizes **Framer Motion** to elegantly fade, translate, and mount text elements over 4 viewport heights mathematically perfectly, preventing DOM overlap.
- **Dark Mode Excellence**: The UI is styled with Tailwind CSS, utilizing a deep `#050505` charcoal base that perfectly merges the boundaries of the canvas images into total darkness.
- **Next.js 14 App Router**: Written cleanly with separated Client/Server Components for optimized rendering.

## 🚀 Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Animation Engine**: Framer Motion
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Renderer**: HTML5 Canvas 2D Context

## 🛠️ Local Development
To run this project locally on your machine:
```bash
# Install the necessary dependencies
npm install

# Spin up the development server
npm run dev
```
Open your browser to `http://localhost:3000` to see the keyboard scroll sequence in action.

## 🌍 Deployment
This repository is pre-configured to be deployed blazingly fast using Node.js hosting providers like **Render.com**. Ensure you set the environment variable `NODE_VERSION=20` to support modern Next.js 14 features during compilation.
