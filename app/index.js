import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { HomeScreen } from "../src/screens/HomeScreen";
import { DetailsScreen } from "../src/screens/DetailsScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: "Metal Prices" }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
      />
    </Stack.Navigator>
  );
}