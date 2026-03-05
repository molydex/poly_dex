# Poly Dex Telegram Mini App

Next.js + TypeScript + Tailwind starter configured for Telegram Mini Apps.

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open the app in your browser:

```bash
http://localhost:3000
```

## Telegram Mini App notes

- The `TelegramProvider` component initializes `window.Telegram.WebApp` and expands the app.
- Tailwind is configured to use Telegram theme colors via CSS variables such as `--tg-theme-bg-color`.
- When registering the Mini App in BotFather, point the URL to your deployed Next.js app.

