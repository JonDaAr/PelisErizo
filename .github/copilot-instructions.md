# AI Agent Instructions for PelisErizo

## Project Overview
PelisErizo is a React-based movie discovery application built with Vite. The app integrates with The Movie Database (TMDb) API for movie data and Firebase for authentication and data persistence.

## Key Technologies & Dependencies
- React 18 with Vite for build tooling
- Firebase (Authentication & Firestore)
- TMDb API for movie data
- React Bootstrap & Bootstrap for UI components
- React Router for navigation
- React Slick for carousel functionality

## Architecture & Components

### Core Services
1. **Firebase Integration** (`src/firebaseConfig.js`)
   - Handles authentication and Firestore database connections
   - All Firebase interactions should be centralized here

2. **TMDb API Service** (`src/api/TMDb.js`)
   - Manages movie data fetching and transformation
   - Key functions:
     - `searchMovie()`: Main search functionality
     - `getRandomMovies()`: Fetches movies based on predefined queries
     - `getLatestMovies()`: Gets current year releases
     - `getRecommendedMovies()`: Fetches recommended content

### Component Structure
- `src/component/`
  - `buscarPelicula/`: Search functionality
  - `carrusel/`: Movie carousel display
  - `moviCard/`: Individual movie display cards
  - `movieGrid/`: Grid layout for movie lists
  - `nav/`: Navigation components
  - `ListaCompartida.jsx`: Shared movie list component

## Development Workflows

### Setup & Running
```bash
npm install  # Install dependencies
npm run dev  # Start development server
npm run build  # Build for production
```

### Key Patterns
1. **Movie Data Transformation**
   - Always transform TMDb API responses to internal format (see `searchMovie()` in `TMDb.js`)
   - Include poster fallbacks for missing images

2. **State Management**
   - Firebase authentication state used for user context
   - Component-level state for UI interactions
   - Firestore for persistent data

## Integration Points
1. **TMDb API**
   - Base URL: `https://api.themoviedb.org/3`
   - Responses are in Spanish (`language=es-ES`)
   - Images served from `https://image.tmdb.org/t/p/`

2. **Firebase**
   - Authentication: Email/password based
   - Firestore: Used for storing user-specific data

## Common Tasks
1. **Adding New API Endpoints**
   - Add new function to `TMDb.js`
   - Follow existing pattern for data transformation
   - Handle image URLs consistently

2. **Creating New Components**
   - Place in appropriate subfolder under `src/component/`
   - Include separate CSS file for styling
   - Follow React Bootstrap patterns for consistency

## Areas Needing Attention
- TypeScript integration pending (see README notes)
- ESLint configuration can be expanded for production use