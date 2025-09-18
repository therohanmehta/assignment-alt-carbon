# Alt Carbon Assignment

An immersive, interactive web experience showcasing Enhanced Rock Weathering technology through a beautiful underwater coral reef theme. Built with React, TypeScript, and featuring sophisticated animations powered by GSAP.

## 🌊 Project Overview

This project presents Alt Carbon's Enhanced Rock Weathering technology through an engaging underwater experience. The site features:

- **Immersive Coral Reef Environment** - Animated coral clusters and marine life
- **Advanced Text Animations** - GSAP-powered text reveals and effects
- **Interactive Elements** - Information popovers and scroll-triggered animations
- **Responsive Design** - Optimized for various screen sizes
- **Performance Optimized** - Smooth animations with reduced motion support


## 🚀 Quick Start

### Prerequisites

- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd alt-carbon-assignment
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** to `http://localhost:5173`

The site will automatically reload when you make changes to the source code.

## 📦 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build optimized production bundle
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality checks

## 🛠️ Tech Stack

- **React 19** - Latest React with concurrent features
- **TypeScript** - Type safety and enhanced developer experience
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework
- **GSAP** - Professional-grade animation library
- **@gsap/react** - React integration for GSAP
- **Headless UI** - Unstyled, accessible UI components
- **ESLint** - Code linting with React-specific rules

## 📁 Project Structure

```
alt-carbon-assignment/
├── public/
│   ├── assets/
│   │   ├── animals/          # Marine life sprites
│   │   └── sprites/          # Coral and environmental assets
│   ├── background/           # Background images and patterns
│   ├── fonts/               # Custom font files
│   └── icons/               # Logo and icon assets
├── src/
│   ├── components/
│   │   ├── animations/      # Animation components
│   │   │   ├── BackgroundLayers.tsx
│   │   │   ├── CoralClusters.tsx
│   │   │   ├── MarineLife.tsx
│   │   │   └── StaticFish.tsx
│   │   ├── sections/        # Page sections
│   │   │   ├── HeroSection.tsx
│   │   │   └── ContentSection.tsx
│   │   ├── InfoPopovers.tsx # Interactive information elements
│   │   ├── Nav-bar.tsx      # Navigation component
│   │   └── SpriteAnimation.tsx
│   ├── hooks/               # Custom React hooks
│   │   ├── useParallax.ts
│   │   ├── useScrollAnimation.ts
│   │   ├── useTextAnimation.ts
│   │   └── useViewportAnimation.ts
│   ├── config/              # Configuration files
│   │   └── infoPopoverConfig.ts
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles and CSS variables
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite build configuration
└── eslint.config.js         # ESLint configuration
```

## 🎨 Animation System

The project features a sophisticated animation system built with GSAP:

### Custom Animation Hooks

- **`useTextAnimation`** - Character-by-character text reveals with blur effects
- **`useScrollTextAnimation`** - Scroll-triggered text animations
- **`useScrollAnimation`** - General scroll-based animations
- **`useParallax`** - Parallax scrolling effects
- **`useViewportAnimation`** - Viewport-based animation triggers

### Animation Components

- **`MarineLife`** - Animated marine creatures with realistic movement
- **`CoralClusters`** - Dynamic coral formations with growth animations
- **`BackgroundLayers`** - Layered background with parallax effects
- **`StaticFish`** - Positioned fish elements with subtle animations

## 🌊 Key Features Explained

### Enhanced Rock Weathering Presentation
The site presents Alt Carbon's Enhanced Rock Weathering technology through an underwater metaphor, symbolizing the ocean's role in carbon sequestration.

### Interactive Information System
Information popovers provide detailed explanations without disrupting the immersive experience.

### Performance Optimizations
- Reduced motion support for accessibility
- Optimized animations with GSAP's performance features
- Efficient asset loading and management

## 🚀 Production Deployment

### Build for Production
```bash
npm run build
```

The optimized build will be created in the `dist/` directory.

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload the dist/ folder to Netlify
```

### Deploy to Other Platforms
The built static files in the `dist/` directory can be deployed to any static hosting service.

## 🎯 Browser Support

- **Modern Browsers** - Chrome, Firefox, Safari, Edge (latest versions)
- **JavaScript Required** - The site relies on JavaScript for animations
- **WebGL Support** - Recommended for optimal animation performance

## ♿ Accessibility

- **Reduced Motion** - Respects user's motion preferences
- **Semantic HTML** - Proper heading structure and landmarks
- **Keyboard Navigation** - Full keyboard accessibility
- **Screen Reader Support** - Appropriate ARIA labels and descriptions

## 🔧 Development


### Customizing Styles
- Modify CSS variables in `src/index.css`
- Use Tailwind utilities for component styling
- Custom fonts are loaded from `public/fonts/`

### Asset Management
- Place images in appropriate `public/assets/` subdirectories
- Optimize images for web before adding
- Use descriptive filenames for better organization

## 📚 Learn More

- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [GSAP Documentation](https://greensock.com/docs/)
- [Headless UI Documentation](https://headlessui.com/)