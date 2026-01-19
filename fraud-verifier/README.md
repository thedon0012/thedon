# Fraud Verifier - Anti-Fraud Verification Platform

A clean, minimal, citizen-friendly anti-fraud verification platform focused on simplicity, trust, and ease of use.

## Features

- **Citizen-Friendly Design**: Clean, minimal interface that feels safe and trustworthy
- **Multi-Language Support**: English and Hindi with toggle functionality
- **Five Verification Options**:
  1. Verify Phone Number
  2. Verify Message/SMS/WhatsApp
  3. Verify Website/Link
  4. Verify App/APK
  5. Report a Scam
- **Clear Risk Indicators**: Visual indicators (Safe, Suspicious, High Risk)
- **Action Guidance**: Clear recommendations on what to do next
- **Mobile-First Design**: Optimized for mobile devices

## Design Philosophy

- Light theme by default with soft blue and green accents
- Rounded cards and buttons for friendly appearance
- Large readable fonts and high contrast for accessibility
- Minimal text with more icons for better understanding
- Non-threatening interface suitable for senior citizens and those with low digital literacy

## Components

### Homepage
- Simple header with app name and subtitle
- Five large action cards with icons and descriptions
- Language toggle (English/Hindi)

### Verification Views
Each verification type has its own view with appropriate input fields:
- Phone: Country code and number input
- Message: Text area and screenshot upload
- Website: URL input field
- App: APK file upload
- Report: Scam details form

### Results View
- Clear visual risk indicator (green/yellow/red)
- Human-readable risk explanation
- Action guidance with icons
- Back to home button

## How to Run

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to the address shown in the terminal

## Technical Implementation

- Built with React and Vite
- Uses inline styles instead of external libraries for lightweight implementation
- Fully responsive design
- Accessible interface with proper focus management
- No external dependencies beyond React and Vite
