/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../navigation/AuthStack';
import { useNavigation } from '@react-navigation/native';
import { Screens } from '../../../constants/Screens';

type NavigationProp = NativeStackNavigationProp<
  AuthStackParamList,
  typeof Screens.PHONE_NUMBER
>;

const PhoneNumberScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleSendOtp = () => {
    // TODO: Integrate Firebase OTP here
    navigation.navigate(Screens.OTP_VERIFICATION, { phoneNumber });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter Phone Number</Text>
      <TextInput
        style={styles.input}
        placeholder="Phone number"
        keyboardType="phone-pad"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        maxLength={10}
      />
      <TouchableOpacity
        style={[
          styles.button,
          {
            backgroundColor: phoneNumber.length < 10 ? '#007bff40' : '#007bff',
          },
        ]}
        onPress={handleSendOtp}
        disabled={phoneNumber.length < 10}>
        <Text style={styles.buttonText}>Send OTP</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PhoneNumberScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 24 },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '500' },
});
