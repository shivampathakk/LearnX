// // TODO: add code here
// import React from 'react';
// import {NavigationContainer} from '@react-navigation/native';
// import {createNativeStackNavigator} from '@react-navigation/native-stack';
// import {ThemeProvider, useTheme} from '../context/ThemeContext';
// import {Login} from '../screens/Login';
// import {SignUp} from '../screens/SignUp';
// import {Onboarding1} from '../screens/Onboarding1';
// import {Onboarding2} from '../screens/Onboarding2';
// import {Onboarding3} from '../screens/Onboarding3';
// import {MainTabs} from './MainTabs';
// import {CourseDetails} from '../screens/CourseDetails';
// import {CoursePlayer} from '../screens/CoursePlayer';
// import {PaymentSuccess} from '../screens/PaymentSuccess';

// const Stack = createNativeStackNavigator();

// const AppInner = () => {
//   const {theme} = useTheme();

//   return (
//     <NavigationContainer
//       theme={{
//         dark: false,
//         colors: {
//           primary: theme.accent,
//           background: theme.background,
//           card: theme.card,
//           text: theme.text,
//           border: theme.border,
//           notification: theme.accent,
//         },
//       }}>
//       <Stack.Navigator screenOptions={{headerShown: false}}>
//         <Stack.Screen name="Onboarding1" component={Onboarding1} />
//         <Stack.Screen name="Onboarding2" component={Onboarding2} />
//         <Stack.Screen name="Onboarding3" component={Onboarding3} />
//         <Stack.Screen name="Login" component={Login} />
//         <Stack.Screen name="SignUp" component={SignUp} />
//         <Stack.Screen name="MainTabs" component={MainTabs} />
//         <Stack.Screen name="CourseDetails" component={CourseDetails} />
//         <Stack.Screen name="CoursePlayer" component={CoursePlayer} />
//         <Stack.Screen name="PaymentSuccess" component={PaymentSuccess} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// };

// export const AppNavigator = () => (
//   <ThemeProvider>
//     <AppInner />
//   </ThemeProvider>
// );








import React from 'react';
import {
  NavigationContainer,
  DefaultTheme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ThemeProvider, useTheme } from '../context/ThemeContext';
import { Login } from '../screens/Login';
import { SignUp } from '../screens/SignUp';
import { Onboarding1 } from '../screens/Onboarding1';
import { Onboarding2 } from '../screens/Onboarding2';
import { Onboarding3 } from '../screens/Onboarding3';
import { Onboarding } from '../screens/Onboarding';
import { MainTabs } from './MainTabs';
import { CourseDetails } from '../screens/CourseDetails';
import { CoursePlayer } from '../screens/CoursePlayer';
import { PaymentSuccess } from '../screens/PaymentSuccess';

const Stack = createNativeStackNavigator();

const AppInner = () => {
  const { theme } = useTheme();

  // yahan DefaultTheme ko extend kar rahe hain
  const navTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: theme.accent,
      background: theme.background,
      card: theme.card,
      text: theme.text,
      border: theme.border,
      notification: theme.accent,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator initialRouteName="Onboarding" screenOptions={{ headerShown: false }}>
        {/* <Stack.Screen name="Onboarding1" component={Onboarding1} />
        <Stack.Screen name="Onboarding2" component={Onboarding2} />
        <Stack.Screen name="Onboarding3" component={Onboarding3} /> */}
        <Stack.Screen
          name="Onboarding"
          component={Onboarding}
          options={{ headerShown: false }}
        />


        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="SignUp" component={SignUp} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="CourseDetails" component={CourseDetails} />
        <Stack.Screen name="CoursePlayer" component={CoursePlayer} />
        <Stack.Screen name="PaymentSuccess" component={PaymentSuccess} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export const AppNavigator = () => (
  <ThemeProvider>
    <AppInner />
  </ThemeProvider>
);
