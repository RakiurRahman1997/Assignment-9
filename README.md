# 🌱 GreenNest – Indoor Plant Care & Store

A beautiful single-page web application for plant lovers to explore plant care guides, buy plants, and book expert consultations.

## 🚀 Features

- **Responsive Design**: Works seamlessly on all devices
- **Firebase Authentication**: Secure login, signup, Google Sign-In, and password reset
- **Plant Catalog**: Browse and view detailed information about indoor plants
- **Protected Routes**: Secure access to plant details and profile pages
- **User Profile Management**: Update profile information
- **Consultation Booking**: Book expert consultations for plant care
- **Modern UI**: Built with DaisyUI and Tailwind CSS

## 📋 Prerequisites

- A Firebase project with Authentication enabled
- Google Sign-In provider enabled in Firebase Console

## 🔧 Setup Instructions

### 1. Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable Email/Password
   - Enable Google Sign-In provider
4. Get your Firebase config:
   - Go to Project Settings > General
   - Scroll down to "Your apps"
   - Copy the config values

### 2. Update Firebase Config

Open `firebase-config.js` and replace the placeholder values with your actual Firebase configuration:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

### 3. Run the Project

#### Option 1: Using a Local Server (Recommended)

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

#### Option 2: Using VS Code Live Server

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 📁 Project Structure

```
greenNest/
├── index.html          # Main HTML file
├── app.js              # Main JavaScript application logic
├── firebase-config.js  # Firebase configuration
├── plants.json         # Plant data
├── styles.css          # Custom styles
└── README.md           # This file
```

## 🎯 Key Features Implementation

### Authentication

- Email/Password login and signup
- Google Sign-In
- Password reset functionality
- Password validation (uppercase, lowercase, minimum 6 characters)
- Password visibility toggle

### Plant Catalog

- Display plants from JSON data
- View detailed plant information
- Protected route for plant details (requires login)

### User Profile

- View user information
- Update display name and photo URL
- Real-time profile updates

### Routing

- Hash-based routing for SPA functionality
- Protected routes with redirect to login
- Navigation state preservation

## 🎨 Technologies Used

- **HTML5**: Structure
- **CSS3**: Styling
- **JavaScript (ES6+)**: Application logic
- **Tailwind CSS**: Utility-first CSS framework
- **DaisyUI**: Component library for Tailwind
- **Firebase**: Authentication and backend services
- **Swiper.js**: Hero slider/carousel
- **Font Awesome**: Icons

## 📝 Assignment Requirements Checklist

✅ Responsive layout with Navbar and Footer  
✅ Firebase Authentication (Login, Signup, Google, Forgot Password)  
✅ JSON data for plants (8+ plants included)  
✅ Home page with Hero, Top Rated Plants, Tips, Experts sections  
✅ Protected Plant Details page with booking form  
✅ Profile page with update functionality  
✅ Password validation and toggle  
✅ Toast notifications  
✅ SPA routing  
✅ Extra section (Plant of the Week)

## 🔐 Security Notes

- All authentication is handled securely through Firebase
- Protected routes check authentication state
- Password validation ensures strong passwords
- User data is managed through Firebase Auth

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🐛 Troubleshooting

### Firebase Errors

- Ensure Firebase config values are correct
- Check that Authentication is enabled in Firebase Console
- Verify Google Sign-In provider is enabled

### CORS Issues

- Make sure you're running the project through a local server, not file://
- Check that plants.json is accessible

### Authentication Issues

- Clear browser cache and cookies
- Check Firebase Console for any error logs
- Verify email format is correct

## 📄 License

This project is created for educational purposes as part of Assignment-09.

## 👨‍💻 Developer Notes

- Replace Firebase config before deployment
- Update plant images URLs if needed
- Customize colors and styling in `styles.css`
- Add more plants to `plants.json` as needed

---

**© 2025 GreenNest. All rights reserved.**
