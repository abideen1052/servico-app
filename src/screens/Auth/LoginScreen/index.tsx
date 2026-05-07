import { Text } from 'react-native';
import React from 'react';
import { ScreenWrapper } from '../../../components';
import { styles } from './styles';

const LoginScreen = () => {
  return (
    <ScreenWrapper>
      <Text style={styles.title}>LoginScreen</Text>
    </ScreenWrapper>
  );
};

export default LoginScreen;
