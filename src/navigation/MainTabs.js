// TODO: add code here
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Home} from '../screens/Home';
import {Courses} from '../screens/Courses';
import {Search} from '../screens/Search';
import {MyCourses} from '../screens/MyCourses';
import {Account} from '../screens/Account';
import {useTheme} from '../context/ThemeContext';
import Icon from 'react-native-vector-icons/Feather';

const Tab = createBottomTabNavigator();

export const MainTabs = () => {
  const {theme} = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.background,
          borderTopColor: theme.border,
          height: 72,
          paddingBottom: 12,
        },
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.textMuted,
        tabBarIcon: ({color}) => {
          let iconName = 'circle';

          if (route.name === 'Home') iconName = 'home';
          if (route.name === 'Course') iconName = 'layers';
          if (route.name === 'Search') iconName = 'search';
          if (route.name === 'Message') iconName = 'message-circle';
          if (route.name === 'Account') iconName = 'user';

          return <Icon name={iconName} size={20} color={color} />;
        },
        tabBarLabelStyle: {
          fontSize: 11,
        },
      })}>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Course" component={Courses} />
      <Tab.Screen name="Search" component={Search} />
      <Tab.Screen name="Message" component={MyCourses} />
      <Tab.Screen name="Account" component={Account} />
    </Tab.Navigator>
  );
};
