import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screens } from '../../constants/Screens';

const Dashboard = () => {
  const navigation = useNavigation();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <TouchableOpacity
        onPress={() => navigation.navigate(Screens.OPTIMISED_LIST)}>
        <Text>Optimized List</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate(Screens.BASE_LIST)}>
        <Text>Base List</Text>
      </TouchableOpacity>
    </View>
  );
};
export default Dashboard;
