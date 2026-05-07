import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';

import ProviderProfile from '../screens/Customer/ProviderProfile';
import BookingConfirm from '../screens/Customer/BookingConfirm';
import BookingSuccess from '../screens/Customer/BookingSuccess';
import CustomerHomeScreen from '../screens/Customer/CustomerHomeScreen';
import { colors } from '../themes/colors';

const Tab = createBottomTabNavigator();

function TabIcon({ label, color, focused }: any) {
  return (
    <View style={styles.iconWrapper}>
      <Text style={[styles.iconText, { color }]}>{label}</Text>
      {focused && <View style={styles.activeDot} />}
    </View>
  );
}

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.black,
        tabBarLabelStyle: styles.tabLabel,
        // eslint-disable-next-line react/no-unstable-nested-components
        tabBarIcon: ({ color, focused }) => (
          <TabIcon label={route.name} color={color} focused={focused} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={CustomerHomeScreen} />
      <Tab.Screen name="Search" component={ProviderProfile} />
      <Tab.Screen name="Bookings" component={BookingConfirm} />
      <Tab.Screen name="Earnings" component={BookingConfirm} />
      <Tab.Screen name="Profile" component={BookingSuccess} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 64,
    borderTopWidth: 0.5,
    borderTopColor: colors.border,
    backgroundColor: colors.white,
    paddingBottom: 8,
    paddingTop: 8,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 2,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 22,
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.primary,
    marginTop: 3,
  },
});
