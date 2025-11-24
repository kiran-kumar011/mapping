import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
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
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={Screens.DASHBOARD} component={Dashboard} />
      <Stack.Screen
        name={Screens.OPTIMISED_LIST}
        component={OptimisedFlatList}
      />
      <Stack.Screen name={Screens.BASE_LIST} component={BaseLineFlatList} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
