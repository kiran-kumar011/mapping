import React from 'react';
import { StatusBar } from 'react-native';
import RootStack from './app/navigation/RootStack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const App = () => {
  return (
    <SafeAreaProvider
      style={{
        flex: 1,
      }}>
      <StatusBar barStyle="dark-content" />
      <RootStack />
    </SafeAreaProvider>
  );
};

export default App;
