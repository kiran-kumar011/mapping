import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PhoneNumberScreen from '../modules/auth/screens/PhoneNumberScreen';
import OtpVerificationScreen from '../modules/auth/screens/VerifyOTP';
import { Screens } from '../constants/Screens';

export type AuthStackParamList = {
  PhoneNumber: undefined;
  OtpVerification: { phoneNumber: string };
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={Screens.PHONE_NUMBER} component={PhoneNumberScreen} />
      <Stack.Screen
        name={Screens.OTP_VERIFICATION}
        component={OtpVerificationScreen}
      />
    </Stack.Navigator>
  );
};

export default AuthNavigator;
