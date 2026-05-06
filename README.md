# Authentication App

## Overview
A React-based authentication application built with Vite, Tailwind CSS, and Framer Motion. The app features a modular architecture for API services and UI components, styled with a premium black and yellow theme.

## App Flow

### 1. Initialization
- The application starts at src/main.jsx, which renders src/App.jsx.
- App.jsx wraps the entire application in the AuthProvider component from src/context/AuthContext.jsx.
- On mount, AuthProvider checks for an existing accessToken in localStorage.
- If a token is found, it calls getCurrentUserApi to fetch user details and populate the global state.

### 2. Routing
- The application uses react-router-dom for navigation.
- Public routes (/login, /register) are accessible only when the user is not authenticated.
- Protected routes (/dashboard) are accessible only when the user is authenticated.
- Redirect logic ensures users are sent to the correct page based on their authentication status.

### 3. Registration
- The user fills out the registration form in src/components/authUiComponent/RegisterUi.jsx.
- On submission, registerApi is called with the user data.
- Upon successful registration, the user is redirected to the login page.

### 4. Login
- The user enters credentials in src/components/authUiComponent/LoginComponent.jsx.
- loginApi is called to authenticate the user.
- On success, accessToken and refreshToken are stored in localStorage, and the global user state is updated.
- The user is then redirected to the dashboard.

### 5. Dashboard
- src/components/authUiComponent/DashboardComponent.jsx displays the authenticated user's profile information including username, email, and role.
- It provides a logout option to end the session.

### 6. Logout
- The logout process calls logoutApi.
- It clears tokens from localStorage and resets the global user state to null.
- The user is automatically redirected back to the login page.

## Project Structure

### Services
- src/services/apiClient.js: Centralized fetch client for handling API requests, headers, and error logic.
- src/services/auth/: Contains modular files for each authentication API endpoint (loginApi.js, registerApi.js, logoutApi.js, userApi.js).

### UI Components
- src/components/authUiComponent/: Modular UI components for authentication and dashboard pages.
- src/components/ui/: Reusable base UI components such as Buttons and Inputs.

### Context
- src/context/AuthContext.jsx: Manages global authentication state and provides methods for login, registration, and logout to the rest of the app.

## Setup Instructions

### Prerequisites
- Node.js installed on your system.
- Bun (recommended) or npm.

### Installation
1. Clone the repository to your local machine.
2. Open a terminal in the project root directory.
3. Install dependencies:
   ```bash
   bun install
   ```
   (Alternatively, use npm install)

### Running the App
1. Start the development server:
   ```bash
   bun run dev
   ```
   (Alternatively, use npm run dev)
2. Open your browser and navigate to the URL provided in the terminal (usually http://localhost:5173).

### Building for Production
1. Create a production build:
   ```bash
   bun run build
   ```
   (Alternatively, use npm run build)
2. The production-ready files will be available in the dist folder.
