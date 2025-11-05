# Granth Daan - Donation Platform

A modern Next.js application for Granth Daan, celebrating the 3rd anniversary of Sadhakas Bhawan.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Add your QR code image:
   - Place your UPI payment QR code image in the `public` folder
   - Name it `qr-code.png` (or update the path in `app/page.tsx`)

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- ✨ Modern and responsive design
- 📱 Mobile and desktop friendly
- 💳 Static UPI QR code display
- 📚 Scriptural references and benefits
- 🔗 Notion embed for donation form
- 🎨 Beautiful saffron/orange theme matching the spiritual occasion

## Customization

### Update QR Code Image

1. Replace the image in the `public` folder with your UPI QR code
2. Ensure it's named `qr-code.png` or update the path in `app/page.tsx`

### Update Notion Embed

Edit `app/page.tsx` and update the iframe `src` attribute with your Notion form URL.

### Customize Theme Colors

Edit `tailwind.config.ts` to modify the color scheme.
