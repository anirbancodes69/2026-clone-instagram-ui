import { NavigationContainer } from '@react-navigation/native';

import { useAuth } from '../context/AuthContext';
import LoadingScreen from '../screens/LoadingScreen';
import AuthStack from './AuthStack';
import BottomTabs from './BottomTabs';

export default function RootNavigator() {
  const { authToken, isLoading } = useAuth();

  // Show loading screen while restoring auth state
  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      {authToken ? <BottomTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}

