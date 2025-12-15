# FOMO Widget Showcase

A collection of high-conversion FOMO (Fear of Missing Out) widgets designed for artisan e-commerce websites. These widgets provide social proof and urgency to increase conversion rates.

## Features

### Original Widgets
- **Recent Purchase Widget** - Wood plank design showing recent customer purchases
- **Countdown Widget** - Green-themed timer creating urgency for limited offers
- **Stock Widget** - Rotating activity cards showing stock alerts, cart activity, and popular products

### Social Proof Stacks
Dynamic stacking widgets that cycle through notifications:

1. **Minimalist Text** - Subtle purchase notifications with clean design
2. **Live Traffic** - Real-time viewer count with animated indicators
3. **Social Trust** - Trust badges with ratings and customer reviews
4. **Product Cards** - Rich media purchase feed with product images

## Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Lucide React** - Icons

## Run Locally

**Prerequisites:** Node.js (v16 or higher)

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the local URL shown in the terminal (usually `http://localhost:5173`)

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
custom-fomo/
├── components/
│   └── widgets/
│       ├── CountdownWidget.tsx
│       ├── StockWidget.tsx
│       ├── RecentPurchaseWidget.tsx
│       ├── SimpleTextWidget.tsx
│       ├── RecentPurchaseCard.tsx
│       ├── LiveViewersWidget.tsx
│       ├── TrustBadgeWidget.tsx
│       └── WidgetStack.tsx
├── constants.ts          # Mock data for widgets
├── types.ts             # TypeScript type definitions
└── App.tsx              # Main application component
```

## Customization

All widgets support Turkish language and can be customized by modifying:
- **constants.ts** - Update mock data, product names, customer names
- **Widget components** - Customize colors, animations, and styling
- **types.ts** - Extend type definitions for additional fields

## License

MIT
