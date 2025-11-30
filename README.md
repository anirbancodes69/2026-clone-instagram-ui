# Instagram Clone - React Native App

A mobile Instagram-style social media app built with React Native, Expo, and TypeScript. Features a clean, modern UI with authentication, feed, and profile screens.

## Features

- **Authentication Flow**
  - Login with email/password
  - User registration
  - Persistent auth with AsyncStorage
  - Automatic token refresh handling

- **Home Feed**
  - Instagram-style post cards
  - Pull-to-refresh
  - Infinite scroll pagination
  - Loading and error states

- **Profile Screen**
  - User info display
  - Post/Follower/Following stats
  - Log out functionality

- **Navigation**
  - Bottom tab navigation (Home, Search, New Post, Activity, Profile)
  - Auth stack for login/register screens

## Tech Stack

- **React Native** - Mobile framework
- **Expo** (SDK 54) - Development platform
- **TypeScript** - Type safety
- **React Navigation** - Navigation library
- **Axios** - HTTP client
- **AsyncStorage** - Local data persistence

## Prerequisites

Before running the app, ensure you have:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo Go](https://expo.dev/client) app on your phone (for testing on real device)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (optional, for global commands)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd instagram-clone-v1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API (optional)**
   
   If connecting to a backend API, update the configuration in `src/api/config.ts`:
   ```typescript
   // For demo mode (no backend required)
   export const USE_DEMO_MODE = true;
   
   // For real API
   export const USE_DEMO_MODE = false;
   ```

## Running the App

### Start the development server

```bash
npm start
```

This will start the Metro bundler and display a QR code.

### Run on device

1. Install **Expo Go** on your phone
2. Scan the QR code with:
   - **Android**: Expo Go app
   - **iOS**: Camera app

### Run on simulator/emulator

```bash
# iOS Simulator (macOS only)
npm run ios

# Android Emulator
npm run android

# Web browser
npm run web
```

### Clear cache and restart

```bash
npx expo start --clear
```

## Connecting to Laravel Backend

The app is designed to work with a Laravel API backend.

### API Configuration

Update `src/api/config.ts`:

```typescript
// Set to false to use real API
export const USE_DEMO_MODE = false;
```

The app automatically detects the correct API URL based on your environment:
- **Android Emulator**: `http://10.0.2.2:8000`
- **iOS Simulator**: `http://localhost:8000`
- **Real Device**: Uses your machine's local IP (auto-detected from Expo)

### Start Laravel server

Make sure your Laravel server is accessible from your device:

```bash
php artisan serve --host=0.0.0.0 --port=8000
```

### Expected API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/logout` | User logout |
| GET | `/api/me` | Get current user |
| GET | `/api/posts` | Get posts feed |

## Project Structure

```
src/
├── api/                    # API client and endpoints
│   ├── auth.ts             # Auth API functions
│   ├── client.ts           # Axios client with interceptors
│   ├── config.ts           # API configuration
│   ├── posts.ts            # Posts API functions
│   └── types.ts            # API response types
│
├── components/             # Reusable UI components
│   ├── FeedHeader.tsx      # Instagram-style header
│   ├── PostCard.tsx        # Post card component
│   └── index.ts
│
├── context/                # React contexts
│   └── AuthContext.tsx     # Authentication context
│
├── hooks/                  # Custom hooks
│   └── usePosts.ts         # Posts data fetching hook
│
├── mock/                   # Mock/dummy data
│   └── posts.ts            # Dummy posts for offline mode
│
├── navigation/             # Navigation configuration
│   ├── AuthStack.tsx       # Auth screen navigator
│   ├── BottomTabs.tsx      # Main tab navigator
│   ├── RootNavigator.tsx   # Root navigator with auth switching
│   └── index.ts
│
├── screens/                # App screens
│   ├── auth/
│   │   ├── LoginScreen.tsx
│   │   └── RegisterScreen.tsx
│   ├── ActivityScreen.tsx
│   ├── HomeScreen.tsx
│   ├── LoadingScreen.tsx
│   ├── NewPostScreen.tsx
│   ├── ProfileScreen.tsx
│   └── SearchScreen.tsx
│
├── theme/                  # Design system
│   ├── colors.ts           # Color palette
│   ├── spacing.ts          # Spacing scale
│   └── typography.ts       # Typography styles
│
├── types/                  # TypeScript types
│   ├── auth.ts
│   ├── navigation.ts
│   └── post.ts
│
├── utils/                  # Utility functions
│   └── timeAgo.ts          # Time formatting
│
└── App.tsx                 # Root component
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo development server |
| `npm run android` | Run on Android emulator |
| `npm run ios` | Run on iOS simulator |
| `npm run web` | Run in web browser |

## Path Aliases

The project uses path aliases for cleaner imports:

```typescript
import { PostCard } from '@components/index';
import { useAuth } from '@context/AuthContext';
import type { Post } from '@app-types/post';
```

| Alias | Path |
|-------|------|
| `@screens/*` | `src/screens/*` |
| `@components/*` | `src/components/*` |
| `@navigation/*` | `src/navigation/*` |
| `@api/*` | `src/api/*` |
| `@hooks/*` | `src/hooks/*` |
| `@app-types/*` | `src/types/*` |

## Troubleshooting

### Network Error on real device

Make sure:
1. Phone and computer are on the same WiFi network
2. Laravel server is running with `--host=0.0.0.0`
3. Firewall isn't blocking port 8000

### Metro bundler cache issues

```bash
npx expo start --clear
```

### Module not found errors

```bash
rm -rf node_modules
npm install
```

## License

MIT

