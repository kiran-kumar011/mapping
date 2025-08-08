/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { AuthStackParamList } from '../../../navigation/AuthStack';

type OtpScreenRouteProp = RouteProp<AuthStackParamList, 'OtpVerification'>;

const OtpVerificationScreen = () => {
  const { params } = useRoute<OtpScreenRouteProp>();
  const { phoneNumber } = params;

  const [otp, setOtp] = useState('');

  const handleVerifyOtp = () => {
    console.log('Verifying OTP for:', phoneNumber, 'OTP:', otp);
    // TODO: Verify OTP via Firebase
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter OTP sent to {phoneNumber}</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter OTP"
        keyboardType="number-pad"
        value={otp}
        onChangeText={setOtp}
        maxLength={6}
      />
      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: otp.length < 6 ? '#28a74550' : '#28a745' },
        ]}
        onPress={handleVerifyOtp}
        disabled={otp.length < 6}>
        <Text style={styles.buttonText}>Verify OTP</Text>
      </TouchableOpacity>
    </View>
  );
};

export default OtpVerificationScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 20, fontWeight: '500', marginBottom: 20 },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#28a745',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '500' },
});
