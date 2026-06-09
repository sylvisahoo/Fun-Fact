# Fun Factor 🌟

**Fun Factor** is a premium, single-page React.js web application that displays fascinating fun facts. Built with high-performance **Vite**, React 19, and vanilla CSS, the application offers a responsive layout, beautiful glassmorphism theme, smooth fact transition animations, and full keyboard navigation.

---

## 🛠️ Technology Stack
- **Library:** React.js 19 (Latest Stable)
- **Tooling:** Vite 8 (Modern Development Server & Bundler)
- **Styling:** Vanilla CSS3 (Custom Variables, Animations, Glassmorphic effects)
- **Scripting:** Modern JavaScript (ES6+)

---

## ✨ Features
1. **Interactive Glassmorphic Interface:** A frosted-glass fact card that responds dynamically to hover effects and fits all screen sizes.
2. **Animated Transitions:** Facts fade out and slide up/down on navigation using high-performance CSS transitions.
3. **Animated Progress Indicator:** A gradient progress bar at the top of the card shows the navigation progress through the facts.
4. **Disabled Navigation States:** The Previous button is automatically disabled at the first fact, and the Next button is disabled at the last fact.
5. **Keyboard Support:** Navigate through facts using the left (<kbd>←</kbd>) and right (<kbd>→</kbd>) arrow keys.
6. **Responsive Layout:** Adaptive design tailored for mobile phones, tablets, and desktops.

---

## 🚀 React Installation & Setup Guide

Since you are a Flutter developer transitioning into or setting up React, follow these steps to run and build this project:

### 1. Install Node.js
React runs on Node.js. If you do not have it installed:
- **macOS (via Homebrew):**
  ```bash
  brew install node
  ```
- **Windows/macOS/Linux (via Installer):**
  Download the latest LTS version of Node.js from the official site: [https://nodejs.org](https://nodejs.org).

### 2. Verify Installation
To confirm Node.js and `npm` (Node Package Manager) are correctly installed, run the following commands in your terminal:
```bash
node -v
npm -v
```
*Note: This project was built and verified using Node `v22.20.0` and npm `10.9.3`.*

### 3. Project Directory Structure
The React project is laid out under standard SOLID guidelines:
```text
├── index.html            # Main HTML entry point & SEO meta tags
├── package.json          # Dependency list and npm scripts
├── vite.config.js        # Vite bundler configurations
├── eslint.config.js      # Linter rules
├── public/               # Public assets
└── src/
    ├── main.jsx          # React DOM entry point
    ├── App.jsx           # Root React Component (State & UI logic)
    ├── App.css           # Empty styling placeholder (all styled in index.css)
    ├── index.css         # Global style sheet (Design system, Animations, Media queries)
    ├── assets/           # PNG and SVG static assets
    └── data/
        └── facts.js      # Local mock data array containing fun facts
```

### 4. Install Dependencies
Open your terminal, navigate to the project directory, and run the following command to install React, Vite, and all development dependencies:
```bash
npm install
```

### 5. Run the Development Server
To launch the application locally in development mode, run:
```bash
npm start
```
*(or `npm run dev`)*

Once run, it will expose the local URL (usually `http://localhost:5173/`). Open this link in your browser to view the application.

### 6. Build for Production
To package the application into highly optimized static assets (HTML, CSS, JS) suitable for deployment:
```bash
npm run build
```
The production bundle will be generated under the `dist/` directory.

### 7. Preview Production Build
You can test the production build locally before deploying:
```bash
npm run preview
```

---

## 🎨 Mock Data Used
The facts are loaded dynamically from [facts.js](file:///Users/apple/StudioProjects/fun_fact/src/data/facts.js):
```javascript
export const facts = [
  "Peacock is the national bird of India.",
  "Honey never spoils.",
  "Octopuses have three hearts.",
  "Bananas are berries but strawberries are not."
];
```
