import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { CompositeScreenProps } from '@react-navigation/native';

// Auth Stack
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

// Bottom Tabs
export type BottomTabParamList = {
  Home: undefined;
  Search: undefined;
  NewPost: undefined;
  Activity: undefined;
  Profile: undefined;
};

// Root Stack
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

// Screen Props - Auth
export type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, 'Login'>;
export type RegisterScreenProps = NativeStackScreenProps<AuthStackParamList, 'Register'>;

// Screen Props - Tabs
export type HomeScreenProps = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;
export type SearchScreenProps = BottomTabScreenProps<BottomTabParamList, 'Search'>;
export type NewPostScreenProps = BottomTabScreenProps<BottomTabParamList, 'NewPost'>;
export type ActivityScreenProps = BottomTabScreenProps<BottomTabParamList, 'Activity'>;
export type ProfileScreenProps = BottomTabScreenProps<BottomTabParamList, 'Profile'>;
