# Karin — Product Management Dashboard

A mobile shopping app built with React Native (Expo) and TypeScript. Browse products, manage a cart, and complete a mock checkout with Paystack.

---

## Prerequisites

- Node.js 18+
- npm
- [Expo Go](https://expo.dev/go) on your phone, or an Android/iOS emulator

---

## Setup

```bash
# 1. Clone the repo
git clone <repo-url>
cd karin

# 2. Install dependencies
npm install

# 3. Add environment variables
# Create a .env file in the project root:
echo "EXPO_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_your_key_here" > .env

# 4. Start the dev server
npx expo start
```

Scan the QR code with Expo Go, or press `a` (Android), `i` (iOS), or `w` (web) in the terminal.

---

## Test Credentials

**Login** (powered by [DummyJSON](https://dummyjson.com)):
```
Username: emilys
Password: emilyspass
```

**Paystack test card:**
```
Card number: 4084 0840 8408 4081
Expiry:      any future date
CVV:         408
PIN:         0000
OTP:         123456
```

---

## Features

- Product listing with search and category filtering
- Product detail screen
- Cart with quantity controls and AsyncStorage persistence
- Checkout with address/contact form validation
- Mock payment via Paystack (test mode)
- Order confirmation and order history
- Authentication (login/logout) with protected routes

---

## Architecture

See [assessment.txt](./assessment.txt) for a full breakdown of architectural decisions — state management, auth, API layer, form validation, payment flow, and styling choices.

---

## Stack

| Concern | Tool |
|---|---|
| Framework | React Native (Expo) + TypeScript |
| Routing | Expo Router |
| Server state | React Query (TanStack) |
| Cart state | Context API + AsyncStorage |
| Auth storage | Expo SecureStore |
| HTTP | Axios |
| Styling | NativeWind (TailwindCSS) |
| Forms | React Hook Form + Zod |
| Payment | Paystack (test mode) |
| Icons | Hugeicons React Native |
| Product API | DummyJSON |
