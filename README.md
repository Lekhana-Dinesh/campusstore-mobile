# CampusStore

CampusStore is a mobile app for browsing everyday campus essentials. It uses Expo SDK 58, React Native, Expo Router, and TypeScript.

## Assignment 1

This milestone adds a Home screen with the CampusStore name, an original tagline, and a sample North Campus location. The screen sits inside the device's safe area and scrolls on smaller displays. You can type in the native search field, and the **Shop by Category** section introduces what students can browse.

[Home screen](submission/assignment-1/homescreen.png) · [Search with text entered](submission/assignment-1/search-input.png)

[Assignment 1 demo (31.669 seconds)](submission/assignment-1/campusstore-mobile-demo.webm)

## Run locally

1. Install Node.js 22.13 or newer in the 22.x series and an Expo Go version that supports SDK 58. For a physical phone, connect it to the same network as your computer.
2. From the project directory, run:

   ```sh
   npm ci
   npx expo start
   ```

3. Scan the terminal QR code to open the app in Expo Go. With an Android emulator already running, press `a` in the Expo terminal.

## Validation

```sh
npm run lint
npx tsc --noEmit
```

Both checks passed. On an Android emulator running Expo Go 58.0.6, Home opened, the search field accepted `notebook`, and a swipe revealed the category introduction on a compact viewport (about 320 × 404 dp). Physical-phone and iOS testing are pending.
