import React from 'react';
import {
  View,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBarStyle,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { SafeAreaView, Edge } from 'react-native-safe-area-context';
import { styles } from './styles';
import { colors } from '../../themes/colors';

interface ScreenWrapperProps {
  children: React.ReactNode;
  statusBarColor?: string;
  statusBarStyle?: StatusBarStyle;
  backgroundColor?: string;
  withScroll?: boolean;
  keyboardAvoiding?: boolean;
  edges?: Edge[];
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  bounces?: boolean;
  translucent?: boolean;
}

const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  statusBarColor = colors.background,
  statusBarStyle = 'dark-content',
  backgroundColor = colors.background,
  withScroll = false,
  keyboardAvoiding = true,
  edges = ['top', 'left', 'right', 'bottom'],
  style,
  contentContainerStyle,
  bounces = true,
  translucent = false,
}) => {
  const Container = withScroll ? ScrollView : View;
  
  const content = (
    <Container
      style={[styles.content, style]}
      {...(withScroll && {
        contentContainerStyle: [styles.scrollView, contentContainerStyle],
        bounces,
        showsVerticalScrollIndicator: false,
      })}
    >
      {children}
    </Container>
  );

  return (
    <SafeAreaView 
      style={[styles.container, { backgroundColor }]} 
      edges={edges}
    >
      <StatusBar
        backgroundColor={statusBarColor}
        barStyle={statusBarStyle}
        translucent={translucent}
      />
      {keyboardAvoiding ? (
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoidingView}
        >
          {content}
        </KeyboardAvoidingView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
};

export default ScreenWrapper;
