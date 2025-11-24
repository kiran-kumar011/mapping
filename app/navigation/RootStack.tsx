import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './AuthStack';
import AppNavigator from './AppStack';
import EnableLocationScreen from '../modules/auth/screens/EnableLocationScreen';
import { checkLocationPermission } from '../utils/Location';
import { getSecureValue } from '../utils/Keychain';

const RootNavigator = () => {
  const [hasLocationPermission, setHasLocationPermission] = useState<
    boolean | null
  >(null);
  // const [hasToken, setHasToken] = useState<String | null>(null);

  // useEffect(() => {
  //   (async () => {
  //     const granted = await checkLocationPermission();
  //     setHasLocationPermission(granted);
  //   })();
  // }, []);

  // useEffect(() => {
  //   getSecureValue('authToken')
  //     .then(token => setHasToken(token))
  //     .catch(err => console.log(err));
  // }, []);

  // if (hasLocationPermission === null) {
  //   return null; // or a splash/loading screen
  // }

  // if (!hasLocationPermission) {
  //   return (
  //     <EnableLocationScreen
  //       onPermissionGranted={() => setHasLocationPermission(true)}
  //     />
  //   );
  // }

  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
};

export default RootNavigator;
