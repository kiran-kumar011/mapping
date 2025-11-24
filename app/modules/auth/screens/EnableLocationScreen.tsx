import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { requestLocationPermission } from '../../../utils/Location';

interface Props {
  onPermissionGranted: () => void;
}

const EnableLocationScreen: React.FC<Props> = ({ onPermissionGranted }) => {
  const handleEnable = async () => {
    const granted = await requestLocationPermission();
    if (granted) {
      onPermissionGranted();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Location Permission Required</Text>
      <Text style={styles.message}>
        We need your location to proceed. Please grant access.
      </Text>
      <TouchableOpacity style={styles.button} onPress={handleEnable}>
        <Text style={styles.buttonText}>Enable Location</Text>
      </TouchableOpacity>
    </View>
  );
};

export default EnableLocationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  message: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
