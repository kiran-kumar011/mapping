import * as Keychain from 'react-native-keychain';

const SERVICE_NAME = 'com.mapping.token'; // Optional but good practice

/**
 * Store a key-value pair securely.
 * @param key - Key name (e.g., 'authToken')
 * @param value - The string to store
 */
export const setSecureValue = async (
  key: string,
  value: string,
): Promise<boolean> => {
  try {
    await Keychain.setGenericPassword(key, value, {
      service: `${SERVICE_NAME}.${key}`,
    });
    return true;
  } catch (error) {
    console.error('🔐 Error storing value in Keychain:', error);
    return false;
  }
};

/**
 * Retrieve a value by key.
 * @param key - Key name used in setSecureValue
 */
export const getSecureValue = async (key: string): Promise<string | null> => {
  try {
    const credentials = await Keychain.getGenericPassword({
      service: `${SERVICE_NAME}.${key}`,
    });
    return credentials ? credentials.password : null;
  } catch (error) {
    console.error('🔐 Error retrieving value from Keychain:', error);
    return null;
  }
};

/**
 * Reset/Remove a value by key.
 * @param key - Key name used in setSecureValue
 */
export const resetSecureValue = async (key: string): Promise<boolean> => {
  try {
    const result = await Keychain.resetGenericPassword({
      service: `${SERVICE_NAME}.${key}`,
    });
    return result;
  } catch (error) {
    console.error('🔐 Error resetting value in Keychain:', error);
    return false;
  }
};
