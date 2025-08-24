# GoDaddy GitHub Repositories React App

This is a modern React app created with Vite and styled-components. It fetches and displays a list of GoDaddy's GitHub repositories using the public GitHub API.

## Features
- ✨ Modern, responsive design with styled-components
- 📱 Mobile-first responsive layout
- 🎨 GitHub-inspired UI design
- 🔄 Loading states with smooth animations
- ❌ Error handling with user-friendly messages
- 📊 Repository details including:
  - Title and description
  - Link to the repo page
  - Language(s) used
  - Number of stars, forks, open issues, and watchers

## Tech Stack
- **React** - UI library
- **Vite** - Build tool
- **styled-components** - CSS-in-JS styling
- **React Router** - Client-side routing

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure
```
src/
├── components/
│   ├── App.jsx              # Main app component with routing
│   ├── RepoList.jsx         # Repository list page
│   └── RepoDetails.jsx      # Repository details page
├── styles/
│   ├── AppStyles.js         # Main app styles
│   ├── RepoListStyles.js    # Repository list styles
│   ├── RepoDetailsStyles.js # Repository details styles
│   └── commonStyles.js      # Shared styles and theme
└── main.jsx                 # App entry point
```

## Styling Architecture
This project uses **styled-components** for a modern CSS-in-JS approach:

- **Modular Styles**: Each component has its own style file
- **Shared Theme**: Common colors, breakpoints, and media queries
- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Reusable Components**: Styled components for consistent design

## API Used
- [https://api.github.com/orgs/godaddy/repos](https://api.github.com/orgs/godaddy/repos)
- [https://api.github.com/repos/godaddy/{repo}/languages](https://api.github.com/repos/godaddy/{repo}/languages)

---

This project was bootstrapped with Vite and enhanced with styled-components for better maintainability and styling organization.
