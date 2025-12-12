import React from 'react';
import { Text, Platform, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import WalletScreen from '../screens/WalletScreen';
import CashoutScreen from '../screens/CashoutScreen';
import ProfileScreen from '../screens/ProfileScreen';
import HistoryScreen from '../screens/HistoryScreen';

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
  console.log('AppNavigator rendering...');
  
  try {
    return (
      <NavigationContainer
        onReady={() => console.log('NavigationContainer ready')}
        onStateChange={() => console.log('Navigation state changed')}
      >
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#8b2fc9',
            borderTopWidth: 0,
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
          tabBarActiveTintColor: '#4a90e2',
          tabBarInactiveTintColor: '#fff',
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
        }}
        initialRouteName="Home"
      >
        <Tab.Screen
          name="Wallet"
          component={WalletScreen}
          options={{
            tabBarIcon: ({ color, focused }) => (
              <Text style={{ fontSize: 24, color: focused ? '#4a90e2' : color }}>
                💼
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="Cashout"
          component={CashoutScreen}
          options={{
            tabBarIcon: ({ color, focused }) => (
              <Text style={{ fontSize: 24, color: focused ? '#4a90e2' : color }}>
                💵
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ color, focused }) => (
              <Text style={{ fontSize: 24, color: focused ? '#4a90e2' : color }}>
                🏠
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            tabBarIcon: ({ color, focused }) => (
              <Text style={{ fontSize: 24, color: focused ? '#4a90e2' : color }}>
                👤
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="History"
          component={HistoryScreen}
          options={{
            tabBarIcon: ({ color, focused }) => (
              <Text style={{ fontSize: 24, color: focused ? '#4a90e2' : color }}>
                🕐
              </Text>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
    );
  } catch (error) {
    console.error('AppNavigator error:', error);
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <Text style={{ color: '#000' }}>Navigation Error: {error?.toString()}</Text>
      </View>
    );
  }
};

export default AppNavigator;

