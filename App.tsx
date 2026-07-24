/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Home } from './src/views/Home';
import { Profile } from './src/views/Profile';
import Icon from '@react-native-vector-icons/material-design-icons/static';
import type { MaterialDesignIconsIconName } from '@react-native-vector-icons/material-design-icons/static';
import type { ComponentType } from 'react';
import { colors } from './src/theme/colors';

type RootTabParamsList = {
  Home: undefined;
  Profile: undefined;
};

type TabConfig = {
  name: keyof RootTabParamsList;
  labelName: string;
  icone: MaterialDesignIconsIconName;
  component: ComponentType;
};

const tabs: TabConfig[] = [
  {
    name: "Home",
    labelName: "Accueil",
    icone: "home",
    component: Home,
  },
  {
    name: "Profile",
    labelName: "Profil",
    icone: "account",
    component: Profile,
  },
];


const Tab = createBottomTabNavigator<RootTabParamsList>();

function App() {

  return (
    <SafeAreaProvider>
      <StatusBar barStyle='dark-content' backgroundColor='#FFFFFF' />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarInactiveTintColor: '#818181',
            tabBarActiveTintColor: colors.green.dark,
          }}
        >
          {tabs.map(tab => (
            <Tab.Screen
              key={tab.name}
              name={tab.name}
              component={tab.component}
              options={{
                tabBarLabel: tab.labelName,
                tabBarIcon: ({ color, size }) => (
                  <Icon name={tab.icone} size={size} color={color} />
                ),
              }}
            />
          ))}
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
