import { createNativeStackNavigator } from '@react-navigation/native-stack';

import CustomerHomeScreen from '../screens/Customer/CustomerHomeScreen';
import ProviderProfile from '../screens/Customer/ProviderProfile';
import BookingConfirm from '../screens/Customer/BookingConfirm';
import BookingSuccess from '../screens/Customer/BookingSuccess';

const Stack = createNativeStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeScreen" component={CustomerHomeScreen} />
      <Stack.Screen name="ProviderProfile" component={ProviderProfile} />
      <Stack.Screen name="BookingConfirm" component={BookingConfirm} />
      <Stack.Screen name="BookingSuccess" component={BookingSuccess} />
    </Stack.Navigator>
  );
}
