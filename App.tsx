import React from 'react';
import { StatusBar, SafeAreaView } from 'react-native';
import AppNavigator from './app/navigation/AppStack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const App = () => {
  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}>
      <StatusBar barStyle="dark-content" />
      <AppNavigator />
    </SafeAreaView>
  );
};

export default App;
