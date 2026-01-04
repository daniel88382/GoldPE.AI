# Setup Instructions

## Quick Start

1. **Install Dependencies**
   ```bash
   cd goldpe-react
   npm install
   ```

2. **Verify Images**
   Make sure the following images exist in `src/assets/images/`:
   - `Welcome.jpeg`
   - `login.jpeg`
   - `Control.jpeg`

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:3000`

## Project Structure

```
goldpe-react/
├── public/                 # Static assets
├── src/
│   ├── assets/
│   │   └── images/        # Background images (Welcome.jpeg, login.jpeg, Control.jpeg)
│   ├── pages/             # React page components
│   │   ├── Welcome.jsx
│   │   ├── Login.jsx
│   │   ├── Control.jsx
│   │   └── PlaceJewellery.jsx
│   ├── services/          # API and integration services
│   │   ├── api.js         # OTP API service
│   │   └── blynk.js       # Blynk IoT integration
│   ├── App.jsx            # Main app component with routing
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## Features Implemented

✅ **Welcome Page** - Landing page with background image and navigation
✅ **Login Page** - OTP-based authentication with SMS integration
✅ **Control Page** - IoT device control (Pick Jewel, TARE, Timer) via Blynk
✅ **React Router** - Client-side routing between pages
✅ **Responsive Design** - Maintains original design with modern React

## API Configuration

### SMS API (OTP)
- Service: `src/services/api.js`
- Currently uses direct API calls to draft4sms.com
- For production, configure backend API via `VITE_API_BASE_URL` environment variable

### Blynk Integration
- Service: `src/services/blynk.js`
- Token: `x4WDu7lS_7JfNHZIplgf3-xfg09YzKQm`
- Virtual Pins:
  - V10: Pick Jewel
  - V12: TARE
  - V13: Timer

## Development Notes

- The app uses React Router for navigation
- OTP is stored in sessionStorage (for development)
- All original functionality has been preserved
- Images are imported as modules for Vite optimization

## Production Build

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Differences from Original ASP.NET App

1. **Client-side routing** instead of server-side
2. **React components** instead of Razor pages
3. **SessionStorage** for OTP (should use backend in production)
4. **Modern ES6+ JavaScript** instead of inline scripts
5. **Component-based architecture** for better maintainability

