import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import ListeEkrani from './screens/ListeEkrani';
import DetayEkrani from './screens/DetayEkrani';
import KaydedilenlerEkrani from './screens/KaydedilenlerEkrani';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Alttaki iki sekme: Liste ve Kaydedilenler
function Sekmeler() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Hangi sekmedeysek ona uygun simgeyi seç
        tabBarIcon: ({ color, size }) => {
          const ikon = route.name === 'Liste' ? 'list' : 'bookmark';
          return <Ionicons name={ikon} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Liste" component={ListeEkrani} />
      <Tab.Screen name="Kaydedilenler" component={KaydedilenlerEkrani} />
    </Tab.Navigator>
  );
}

// Stack: önce sekmeler gelir, Detay ekranı onların üstünde açılır
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Sekmeler"
          component={Sekmeler}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Detay" component={DetayEkrani} options={{ headerBackTitle: 'Geri' }} /> 
      </Stack.Navigator>
    </NavigationContainer>
  );
}