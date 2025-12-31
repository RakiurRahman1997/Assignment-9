# 🚀 Quick Setup Guide

## Step 1: Firebase Setup

1. **Create Firebase Project**

   - Go to https://console.firebase.google.com/
   - Click "Add project" or select an existing project
   - Follow the setup wizard

2. **Enable Authentication**

   - In Firebase Console, go to **Authentication** > **Sign-in method**
   - Enable **Email/Password** provider
   - Enable **Google** provider (add your OAuth consent screen if needed)

3. **Get Firebase Config**

   - Go to **Project Settings** (gear icon) > **General**
   - Scroll to "Your apps" section
   - Click the web icon (</>) to add a web app
   - Copy the `firebaseConfig` object

4. **Update firebase-config.js**
   - Open `firebase-config.js`
   - Replace the placeholder values with your actual config:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIza...", // Your actual API key
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abc123",
   };
   ```

## Step 2: Run the Project

### Option A: Python HTTP Server

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

### Option B: Node.js http-server

```bash
# Install globally
npm install -g http-server

# Run
http-server -p 8000
```

### Option C: VS Code Live Server

1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

### Option D: PHP Server

```bash
php -S localhost:8000
```

## Step 3: Open in Browser

Navigate to: `http://localhost:8000`

## ✅ Testing Checklist

- [ ] Firebase config is updated
- [ ] Can register new account
- [ ] Can login with email/password
- [ ] Can login with Google
- [ ] Can reset password
- [ ] Can view plant details (after login)
- [ ] Can update profile
- [ ] Can book consultation
- [ ] Navigation works smoothly
- [ ] All pages are responsive

## 🐛 Common Issues

### "Firebase: Error (auth/unauthorized-domain)"

- Add your domain to Firebase Console > Authentication > Settings > Authorized domains

### "CORS error" or "Failed to fetch"

- Make sure you're using a local server, not opening the file directly
- Check that `plants.json` is in the same directory

### "Google Sign-In not working"

- Make sure Google provider is enabled in Firebase Console
- Check that OAuth consent screen is configured (if required)

### Images not loading

- Plant images use placeholder URLs - replace with actual image URLs
- Or use the placeholder service that's already included

## 📝 Notes

- The project uses Firebase CDN, so no npm install needed
- All dependencies are loaded via CDN
- Make sure you have internet connection for CDN resources

---

**Ready to go!** 🎉
