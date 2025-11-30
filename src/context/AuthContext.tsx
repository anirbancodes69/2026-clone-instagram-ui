import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import * as authApi from '../api/auth';
import { getApiErrorMessage } from '../api/client';
import { USE_DEMO_MODE } from '../api/config';
import type { AuthUserDto } from '../api/types';

// Storage keys
const AUTH_TOKEN_KEY = '@auth_token';
const AUTH_USER_KEY = '@auth_user';

// Auth user type (mapped from API)
export interface AuthUser {
  id: string;
  username: string;
  name?: string;
  email?: string;
  avatarUrl?: string;
  bio?: string;
  postsCount?: number;
  followersCount?: number;
  followingCount?: number;
}

// Credentials types
export interface SignInCredentials {
  email: string;
  password: string;
}

export interface SignUpData {
  username: string;
  email: string;
  password: string;
}

// Auth state
export interface AuthState {
  user: AuthUser | null;
  authToken: string | null;
  isLoading: boolean;
}

// Context type
export interface AuthContextType extends AuthState {
  signIn: (credentials: SignInCredentials) => Promise<void>;
  signUp: (data: SignUpData) => Promise<void>;
  signOut: () => Promise<void>;
}

// Action types
type AuthAction =
  | { type: 'RESTORE_TOKEN'; token: string | null; user: AuthUser | null }
  | { type: 'SIGN_IN'; token: string; user: AuthUser }
  | { type: 'SIGN_OUT' }
  | { type: 'SET_LOADING'; isLoading: boolean };

// Initial state
const initialState: AuthState = {
  user: null,
  authToken: null,
  isLoading: true,
};

// Reducer
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'RESTORE_TOKEN':
      return {
        ...state,
        authToken: action.token,
        user: action.user,
        isLoading: false,
      };
    case 'SIGN_IN':
      return {
        ...state,
        authToken: action.token,
        user: action.user,
        isLoading: false,
      };
    case 'SIGN_OUT':
      return {
        ...state,
        authToken: null,
        user: null,
        isLoading: false,
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.isLoading,
      };
    default:
      return state;
  }
}

/**
 * Map API user DTO to app AuthUser
 */
function mapApiUserToAuthUser(apiUser: AuthUserDto): AuthUser {
  return {
    id: String(apiUser.id),
    username: apiUser.username,
    name: apiUser.name,
    email: apiUser.email,
    avatarUrl: apiUser.avatar_url ?? undefined,
    bio: apiUser.bio ?? undefined,
    postsCount: apiUser.posts_count,
    followersCount: apiUser.followers_count,
    followingCount: apiUser.following_count,
  };
}

/**
 * Demo mode auth (fake API responses)
 */
async function demoSignIn(credentials: SignInCredentials): Promise<{ token: string; user: AuthUser }> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  
  if (!credentials.email.includes('@')) {
    throw new Error('Please enter a valid email address');
  }
  if (credentials.password.length < 3) {
    throw new Error('Password is too short');
  }
  
  const fakeToken = `demo_token_${Date.now()}`;
  const fakeUser: AuthUser = {
    id: 'demo_user_1',
    username: credentials.email.split('@')[0],
    name: 'Demo User',
    email: credentials.email,
    postsCount: 0,
    followersCount: 0,
    followingCount: 0,
  };
  
  return { token: fakeToken, user: fakeUser };
}

async function demoSignUp(data: SignUpData): Promise<{ token: string; user: AuthUser }> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  
  const fakeToken = `demo_token_${Date.now()}`;
  const fakeUser: AuthUser = {
    id: `demo_user_${Date.now()}`,
    username: data.username,
    name: data.username,
    email: data.email,
    postsCount: 0,
    followersCount: 0,
    followingCount: 0,
  };
  
  return { token: fakeToken, user: fakeUser };
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider component
interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Restore token on app startup
  useEffect(() => {
    const restoreToken = async () => {
      try {
        const [tokenResult, userResult] = await Promise.all([
          AsyncStorage.getItem(AUTH_TOKEN_KEY),
          AsyncStorage.getItem(AUTH_USER_KEY),
        ]);

        const token = tokenResult;
        const user = userResult ? JSON.parse(userResult) : null;

        if (token && user) {
          dispatch({ type: 'RESTORE_TOKEN', token, user });
        } else {
          dispatch({ type: 'RESTORE_TOKEN', token: null, user: null });
        }
      } catch (error) {
        console.error('Failed to restore auth token:', error);
        dispatch({ type: 'RESTORE_TOKEN', token: null, user: null });
      }
    };

    restoreToken();
  }, []);

  // Sign in
  const signIn = useCallback(async (credentials: SignInCredentials) => {
    dispatch({ type: 'SET_LOADING', isLoading: true });

    try {
      let token: string;
      let user: AuthUser;

      if (USE_DEMO_MODE) {
        const result = await demoSignIn(credentials);
        token = result.token;
        user = result.user;
      } else {
        // Use real API - response is already unwrapped to { user, token }
        const response = await authApi.login({
          email: credentials.email,
          password: credentials.password,
        });
        token = response.token;
        user = mapApiUserToAuthUser(response.user);
      }

      // Persist to storage
      await Promise.all([
        AsyncStorage.setItem(AUTH_TOKEN_KEY, token),
        AsyncStorage.setItem(AUTH_USER_KEY, JSON.stringify(user)),
      ]);

      dispatch({ type: 'SIGN_IN', token, user });
    } catch (error) {
      dispatch({ type: 'SET_LOADING', isLoading: false });
      if (error instanceof Error) {
        throw error;
      }
      const message = getApiErrorMessage(error);
      throw new Error(message);
    }
  }, []);

  // Sign up
  const signUp = useCallback(async (data: SignUpData) => {
    dispatch({ type: 'SET_LOADING', isLoading: true });

    try {
      let token: string;
      let user: AuthUser;

      if (USE_DEMO_MODE) {
        const result = await demoSignUp(data);
        token = result.token;
        user = result.user;
      } else {
        // Use real API - response is already unwrapped to { user, token }
        const response = await authApi.register({
          username: data.username,
          email: data.email,
          password: data.password,
          password_confirmation: data.password,
        });
        token = response.token;
        user = mapApiUserToAuthUser(response.user);
      }

      // Persist to storage
      await Promise.all([
        AsyncStorage.setItem(AUTH_TOKEN_KEY, token),
        AsyncStorage.setItem(AUTH_USER_KEY, JSON.stringify(user)),
      ]);

      dispatch({ type: 'SIGN_IN', token, user });
    } catch (error) {
      dispatch({ type: 'SET_LOADING', isLoading: false });
      if (error instanceof Error) {
        throw error;
      }
      const message = getApiErrorMessage(error);
      throw new Error(message);
    }
  }, []);

  // Sign out
  const signOut = useCallback(async () => {
    try {
      if (!USE_DEMO_MODE) {
        try {
          await authApi.logout();
        } catch {
          // Ignore logout API errors
        }
      }

      await Promise.all([
        AsyncStorage.removeItem(AUTH_TOKEN_KEY),
        AsyncStorage.removeItem(AUTH_USER_KEY),
      ]);

      dispatch({ type: 'SIGN_OUT' });
    } catch (error) {
      console.error('Failed to sign out:', error);
      throw error;
    }
  }, []);

  // Memoize context value
  const contextValue = useMemo<AuthContextType>(
    () => ({
      ...state,
      signIn,
      signUp,
      signOut,
    }),
    [state, signIn, signUp, signOut]
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}

// Custom hook to use auth context
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
