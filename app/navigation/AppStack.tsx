import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { Screens } from '../constants/Screens';
import Dashboard from '../modules/dashboard/dashboard';
import BaseLineFlatList from '../modules/flatList/baseline';
import OptimisedFlatList from '../modules/flatList/optimised';

export type AuthStackParamList = {
  Dashboard: undefined;
  OptimisedFlatList: undefined;
  BaseLineFlatList: undefined;
};

//add a button to navigate to OptimisedFlatList from Dashboard

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: true }}>
        <Stack.Screen
          name={Screens.DASHBOARD}
          options={{ headerShown: false }}
          component={Dashboard}
        />
        <Stack.Screen
          options={{ headerTitle: 'Optimized List' }}
          name={Screens.OPTIMISED_LIST}
          component={OptimisedFlatList}
        />
        <Stack.Screen
          options={{ headerTitle: 'Baseline List' }}
          name={Screens.BASE_LIST}
          component={BaseLineFlatList}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
