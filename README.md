# GoldPE.AI - Automated Pawn Machine

A React application built with Vite for the GoldPE.AI automated pawn machine system.

## Features

- **Welcome Page**: Landing page with navigation to login
- **Login Page**: OTP-based authentication with SMS integration
- **Control Page**: IoT device control via Blynk cloud (Pick Jewel, TARE, Timer)
- **Place Jewellery Page**: Placeholder for future functionality

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Copy images to `src/assets/images/`:
   - Welcome.jpeg
   - login.jpeg
   - Control.jpeg

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm run preview
```

## Project Structure

```
goldpe-react/
├── src/
│   ├── assets/
│   │   └── images/        # Background images
│   ├── pages/
│   │   ├── Welcome.jsx    # Welcome page
│   │   ├── Login.jsx      # Login with OTP
│   │   ├── Control.jsx    # Device control panel
│   │   └── PlaceJewellery.jsx
│   ├── services/
│   │   ├── api.js         # OTP API service
│   │   └── blynk.js       # Blynk IoT integration
│   ├── App.jsx            # Main app with routing
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## Configuration

### SMS API
The OTP service uses draft4sms.com API. Configuration is in `src/services/api.js`.

### Blynk Integration
Blynk cloud token and pin configurations are in `src/services/blynk.js`.

## Technologies

- React 18
- React Router 6
- Vite
- CSS3

## License

Private project for GoldPE.AI

