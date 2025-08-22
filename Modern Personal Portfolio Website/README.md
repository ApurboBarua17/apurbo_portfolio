# Apurbo Barua - Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS, featuring a stunning starfield background with animated meteors and a sleek dark red theme.

## 🌟 Features

- **Multi-page Navigation**: Seamless routing with React Router
- **Starfield Background**: Animated stars and meteors for visual appeal
- **Modern Design**: Dark red theme with glass morphism effects
- **Responsive Layout**: Mobile-first design that works on all devices
- **Project Showcase**: 11+ comprehensive projects with images and GitHub links
- **Professional Sections**: Experience, Skills, Resume, Contact, and Blog pages
- **Interactive Elements**: Hover effects, animations, and smooth transitions
- **Performance Optimized**: Built with Vite for fast development and production builds

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS, Custom CSS animations
- **UI Components**: Radix UI primitives
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Deployment**: Ready for Vercel, Netlify, or GitHub Pages

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ApurboBarua17/apurbo_portfolio.git
   cd apurbo_portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (buttons, cards, etc.)
│   ├── Header.tsx      # Navigation header
│   ├── Footer.tsx      # Footer component
│   ├── Layout.tsx      # Main layout wrapper
│   └── StarfieldBackground.tsx  # Animated background
├── pages/              # Page components
│   ├── HomePage.tsx    # Hero section and overview
│   ├── PortfolioPage.tsx  # Projects showcase
│   ├── ExperiencePage.tsx # Work experience
│   ├── SkillsPage.tsx  # Technical skills
│   ├── ContactPage.tsx # Contact form and info
│   └── ResumePage.tsx  # Resume/CV page
├── styles/             # Global styles and CSS
├── lib/                # Utility functions
└── assets/             # Static assets (images, etc.)
```

## 🎨 Key Features Showcase

### Interactive Starfield Background
- Twinkling stars with randomized positions and animations
- Animated meteors that streak across the screen
- Responsive canvas that adapts to screen size

### Modern Portfolio Sections
- **Home**: Hero section with profile picture and animated elements
- **Portfolio**: Project showcase with filtering and detailed descriptions
- **Experience**: Professional background and achievements
- **Skills**: Technical skills with interactive elements
- **Contact**: Contact form and social media links
- **Resume**: Downloadable resume with professional formatting

### Projects Featured
1. Delta Chi Alumni Platform (Featured)
2. RAG Chatbot with Flask
3. Website Status Checker
4. Sort Visualizer
5. 2048 Game
6. Pomodoro Timer
7. Digital Whiteboard
8. Huffman Encoding Tool
9. Campus Food Platform
10. Recipe Sharing Hub
11. Socioeconomic Analysis Project

## 🌐 Deployment

This project is configured for easy deployment on various platforms:

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `dist`

### Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts: `"deploy": "gh-pages -d dist"`
3. Run: `npm run build && npm run deploy`

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio! If you find any bugs or have suggestions for improvements, please open an issue or submit a pull request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

- **Email**: apurbowolf@email.arizona.edu
- **GitHub**: [@ApurboBarua17](https://github.com/ApurboBarua17)
- **LinkedIn**: [Apurbo Barua](https://linkedin.com/in/apurbo-barua)

---

Built with ❤️ by Apurbo Barua
