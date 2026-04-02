# Summit Resources Website

A premium, modern, and fully responsive website for Summit Resources, a construction and heavy equipment company based in the Pacific Northwest (Wenatchee, WA). This repository holds the complete front-end source code designed to be fast, SEO-friendly, and highly consistent across multiple specific service verticals.

## 🚀 Project Overview

The website is constructed using pure vanilla HTML, CSS, and JS (No heavy frameworks or libraries). It implements a modular component system that allows for easy cloning and expansion of service pages without breaking global styles or requiring extensive CSS refactoring.

### Key Features
- **Modular CSS Architecture** (`css/style.css`): Utilizes deep CSS Variables natively to support consistent spacing, color schemes (Dark Mode base with bright Orange highlights), and typography globally.
- **Dynamic Vanilla JavaScript** (`js/main.js`): Lightweight, dependency-free scripts handling the mobile accordion dropdowns, sticky header intersection observers, parallax animations, intersection fade-ins, and scroll-draggability on sliders. 
- **High-Performance Architecture**: Zero external blockers. Uses optimized `loading="lazy"` on heavy assets. Dropdowns are hardware-accelerated.
- **Fully Responsive**: Adapts seamlessly to 4K desktop screens, tablets, and down to standard mobile screens utilizing unified Flexbox and Grid layouts.

---

## 📁 File Structure

The project directory is structured cleanly for easy handoff and maintainability.

```text
/
├── index.html            // Main homepage with unified service router matrix
├── services.html         // Overview listing of all offered capabilities
├── contact.html          // Lead generation form and company locale details
|
|   # Individual Service Pages (Cloned from modular template system)
├── concrete.html         // Concrete Flatwork & Foundations
├── crushing.html         // Aggregate Crushing 
├── dewatering.html       // Dewatering & Groundwater Management
├── drilling.html         // HDD & Precision Drilling
├── excavation.html       // Excavation & Dirt Work
├── retaining.html        // Rock & Retaining Walls
├── septic.html           // Septic System Installation
├── traffic-control.html  // Professional Flagging and TCP design
├── vac-truck.html        // Vacuum Excavation services
|
├── css/
│   └── style.css         // The unified master stylesheet controlling all aesthetic behaviors.
|
├── js/
│   └── main.js           // Intersection observers, event listeners, and Formspree integration.
|
└── images/               // Project media, AI-generated graphics, icons, and hero covers.
```

---

## 🛠️ How to Deploy & Manage

Because this site is built purely using static files, deployment is exceptionally simple.

**To Run Locally:**
1. Open the folder in VS Code or your preferred IDE.
2. Launch via an extension like "Live Server" or simply double-click `index.html` to open it in your browser.

**To Deploy:**
Upload the entire folder to any static hosting provider such as:
- Netlify (drag-and-drop the folder)
- Vercel
- GitHub Pages
- Bluehost/HostGator cPanel File Manager

**Form Handlers (`main.js`)**
Out of the box, the contact form intercepts submissions using asynchronous Fetch. To direct inquiries to your real inbox:
1. Open `js/main.js`
2. Scroll to the `Contact Form` section (Bottom).
3. Change `'https://formspree.io/f/YOUR_FORM_ID'` to your active Formspree submission endpoint. (Fallback is local `mailto:` if fetch fails).

---

## 🎨 Asset Philosophy

All graphical assets were meticulously curated to support the dark, high-contrast visual theme. 
- *Why-Card Featurettes* utilize floating 3D objects with transparent backgrounds to feel interactive (`hero-excavator-anim` and `hero-1.png`).
- Core service grids accept 1:1 or 16:9 images, gracefully clamped by `object-fit: cover` variables.

**Designed for fast scaling:** If you need to add a new service, simply duplicate `excavation.html`, plug in the new text, add another routing anchor in the `index.html` dropdown menu, and you are immediately live with maximum consistency!
