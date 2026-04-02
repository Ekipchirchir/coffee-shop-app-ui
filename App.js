import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Font from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useState, useEffect, useCallback } from 'react';

import Home from './src/screens/Home';
import Menu from './src/screens/Menu';
import Favorite from './src/screens/Favorite';
import Profile from './src/screens/Profile';
import CoffeeDetails from './src/screens/CoffeeDetails';
import Cart from './src/screens/Cart';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Load Axiforma fonts
const loadFonts = () => Font.loadAsync({
  'Axiforma-Light': require('./assets/fonnts/fonnts.com-Axiforma_Light.ttf'),
  'Axiforma-Regular': require('./assets/fonnts/fonnts.com-Axiforma_Regular.ttf'),
  'Axiforma-Medium': require('./assets/fonnts/fonnts.com-Axiforma_Medium.ttf'),
  'Axiforma-Black': require('./assets/fonnts/fonnts.com-Axiforma-Black.ttf'),
  'Axiforma-Heavy': require('./assets/fonnts/fonnts.com-Axiforma-Heavy.ttf'),
  'Axiforma-Thin': require('./assets/fonnts/fonnts.com-Axiforma-Thin.ttf'),
});

function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: {
          fontFamily: 'Axiforma-Medium',
          fontSize: 12,
        },
        tabBarIcon: ({ focused, color }) => {
          let iconName;
          if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Menu') iconName = focused ? 'book' : 'book-outline';
          else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
          else if (route.name === 'Favorite') iconName = focused ? 'heart' : 'heart-outline';
          else if (route.name === 'Cart') iconName = focused ? 'cart' : 'cart-outline';
          return <Ionicons name={iconName} size={22} color={color} />;
        },
        tabBarActiveTintColor: 'yellow',
        tabBarInactiveTintColor: '#fff',
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Menu" component={Menu} />
      <Tab.Screen name="Cart" component={Cart} />
      <Tab.Screen name="Favorite" component={Favorite} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  // Prevent splash screen from auto-hiding
  useEffect(() => {
    SplashScreen.preventAutoHideAsync();
    loadFonts()
      .then(() => setFontsLoaded(true))
      .catch((err) => console.warn(err));
  }, []);

  // Callback to hide splash once fonts are loaded
  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null; // Keep splash screen visible
  }

  return (
    <NavigationContainer onReady={onLayoutRootView}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Tabs" component={BottomTabs} />
        <Stack.Screen name="CoffeeDetails" component={CoffeeDetails} />
      </Stack.Navigator>
      <StatusBar style="light" />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    backgroundColor: '#231f1f',
    borderTopWidth: 0,
    elevation: 0,
  },
});