// // TODO: add code here
// import React from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';
// import {useTheme} from '../context/ThemeContext';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import {Formik} from 'formik';
// import * as Yup from 'yup';
// import {findUserByEmail} from '../api/courses';
// import Icon from 'react-native-vector-icons/Feather';
// import {useDispatch} from 'react-redux';
// import {setCredentials} from '../store/authSlice';

// const passwordRegex = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{6,}$/;

// const LoginSchema = Yup.object().shape({
//   email: Yup.string().email('Invalid email').required('Email is required'),
//   password: Yup.string()
//     .matches(passwordRegex, 'Min 6 chars, 1 uppercase & 1 special symbol')
//     .required('Password is required'),
// });

// export const Login = ({navigation}) => {
//   const {theme} = useTheme();
//   const dispatch = useDispatch();
//   const [showPassword, setShowPassword] = React.useState(false);

//   const handleSubmitInner = async (values, {setSubmitting, setStatus}) => {
//     try {
//       setStatus(null);
//       const user = await findUserByEmail(values.email.trim());
//       if (!user) {
//         setStatus('No account found with this email');
//         return;
//       }
//       if (user.password !== values.password) {
//         setStatus('Incorrect password');
//         return;
//       }

//       await AsyncStorage.setItem('token', 'dummy-token');
//       await AsyncStorage.setItem('currentUserId', String(user.id));

//       dispatch(
//         setCredentials({
//           token: 'dummy-token',
//           userId: user.id,
//         }),
//       );

//       navigation.replace('MainTabs');
//     } catch (e) {
//       setStatus('Something went wrong, please try again');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       style={[styles.container, {backgroundColor: theme.background}]}
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
//       <View style={styles.inner}>
//         <Text style={[styles.title, {color: theme.text}]}>Log In</Text>

//         <Formik
//           initialValues={{
//             email: 'Cooper_Kristin@gmail.com',
//             password: 'Password1!',
//           }}
//           validationSchema={LoginSchema}
//           onSubmit={handleSubmitInner}>
//           {({
//             handleChange,
//             handleBlur,
//             handleSubmit,
//             values,
//             errors,
//             touched,
//             isSubmitting,
//             status,
//           }) => (
//             <>
//               <Text style={[styles.label, {color: theme.textMuted}]}>
//                 Your Email
//               </Text>
//               <TextInput
//                 style={[
//                   styles.input,
//                   {backgroundColor: theme.card, color: theme.text},
//                 ]}
//                 value={values.email}
//                 onChangeText={handleChange('email')}
//                 onBlur={handleBlur('email')}
//                 keyboardType="email-address"
//                 autoCapitalize="none"
//               />
//               {touched.email && errors.email ? (
//                 <Text style={styles.error}>{errors.email}</Text>
//               ) : null}

//               <Text style={[styles.label, {color: theme.textMuted}]}>
//                 Password
//               </Text>
//               <View
//                 style={[
//                   styles.passwordContainer,
//                   {backgroundColor: theme.card},
//                 ]}>
//                 <TextInput
//                   style={[styles.passwordInput, {color: theme.text}]}
//                   value={values.password}
//                   onChangeText={handleChange('password')}
//                   onBlur={handleBlur('password')}
//                   secureTextEntry={!showPassword}
//                 />
//                 <TouchableOpacity
//                   onPress={() => setShowPassword(p => !p)}
//                   style={styles.eyeButton}>
//                   <Icon
//                     name={showPassword ? 'eye-off' : 'eye'}
//                     size={20}
//                     color={theme.textMuted}
//                   />
//                 </TouchableOpacity>
//               </View>
//               {touched.password && errors.password ? (
//                 <Text style={styles.error}>{errors.password}</Text>
//               ) : null}

//               {status ? <Text style={styles.error}>{status}</Text> : null}

//               <TouchableOpacity
//                 style={{alignSelf: 'flex-end', marginBottom: 24}}>
//                 <Text style={{color: theme.textMuted}}>Forget password?</Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 onPress={handleSubmit}
//                 style={[
//                   styles.button,
//                   {backgroundColor: theme.accent},
//                 ]}>
//                 <Text style={{color: '#FFF', fontWeight: '600'}}>
//                   {isSubmitting ? 'Logging in...' : 'Log In'}
//                 </Text>
//               </TouchableOpacity>

//               <View style={styles.bottomRow}>
//                 <Text style={{color: theme.textMuted}}>
//                   Don&apos;t have an account?
//                 </Text>
//                 <TouchableOpacity
//                   onPress={() => navigation.replace('SignUp')}>
//                   <Text style={{color: theme.accent, marginLeft: 4}}>
//                     Sign up
//                   </Text>
//                 </TouchableOpacity>
//               </View>
//             </>
//           )}
//         </Formik>
//       </View>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {flex: 1},
//   inner: {paddingHorizontal: 24, paddingTop: 80},
//   title: {fontSize: 28, fontWeight: '700', marginBottom: 32},
//   label: {fontSize: 13, marginBottom: 6},
//   input: {
//     borderRadius: 16,
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     marginBottom: 8,
//   },
//   passwordContainer: {
//     borderRadius: 16,
//     paddingHorizontal: 16,
//     marginBottom: 8,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   passwordInput: {
//     flex: 1,
//     paddingVertical: 12,
//   },
//   eyeButton: {
//     marginLeft: 8,
//   },
//   error: {
//     color: '#FF5A5F',
//     fontSize: 12,
//     marginBottom: 4,
//   },
//   bottomRow: {
//     flexDirection: 'row',
//     marginTop: 24,
//     alignSelf: 'center',
//   },
//   button: {
//     paddingVertical: 14,
//     borderRadius: 18,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });





// src/screens/Login.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Formik} from 'formik';
import * as Yup from 'yup';
import {findUserByEmail} from '../api/courses';
import Icon from 'react-native-vector-icons/Feather';
import {useDispatch} from 'react-redux';
import {setCredentials} from '../store/authSlice';

const passwordRegex = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{6,}$/;

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string()
    .matches(passwordRegex, 'Min 6 chars, 1 uppercase & 1 special symbol')
    .required('Password is required'),
});

export const Login = ({navigation}) => {
  const {theme} = useTheme();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = React.useState(false);

  const handleSubmitInner = async (values, {setSubmitting, setStatus}) => {
    try {
      setStatus(null);
      const user = await findUserByEmail(values.email.trim());
      if (!user) {
        setStatus('No account found with this email');
        return;
      }
      if (user.password !== values.password) {
        setStatus('Incorrect password');
        return;
      }

      await AsyncStorage.setItem('token', 'dummy-token');
      await AsyncStorage.setItem('currentUserId', String(user.id));

      dispatch(
        setCredentials({
          token: 'dummy-token',
          userId: user.id,
        }),
      );

      navigation.replace('MainTabs');
    } catch (e) {
      setStatus('Something went wrong, please try again');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, {backgroundColor: theme.background}]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.inner}>
        <Text style={[styles.title, {color: theme.text}]}>Log In</Text>

        <Formik
          initialValues={{
            email: '',
            password: '',
          }}
          validationSchema={LoginSchema}
          onSubmit={handleSubmitInner}>
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
            isSubmitting,
            status,
          }) => (
            <>
              <Text style={[styles.label, {color: theme.textMuted}]}>
                Your Email
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {backgroundColor: theme.card, color: theme.text},
                ]}
                value={values.email}
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder="Your email"
                placeholderTextColor={theme.textMuted}
              />
              {touched.email && errors.email ? (
                <Text style={styles.error}>{errors.email}</Text>
              ) : null}

              <Text style={[styles.label, {color: theme.textMuted}]}>
                Password
              </Text>
              <View
                style={[
                  styles.passwordContainer,
                  {backgroundColor: theme.card},
                ]}>
                <TextInput
                  style={[styles.passwordInput, {color: theme.text}]}
                  value={values.password}
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  secureTextEntry={!showPassword}
                  placeholder="Your password"
                  placeholderTextColor={theme.textMuted}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(p => !p)}
                  style={styles.eyeButton}>
                  <Icon
                    name={showPassword ? 'eye-off' : 'eye'}
                    size={20}
                    color={theme.textMuted}
                  />
                </TouchableOpacity>
              </View>
              {touched.password && errors.password ? (
                <Text style={styles.error}>{errors.password}</Text>
              ) : null}

              {status ? <Text style={styles.error}>{status}</Text> : null}

              <TouchableOpacity
                style={{alignSelf: 'flex-end', marginBottom: 24}}>
                <Text style={{color: theme.textMuted}}>Forget password?</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleSubmit}
                style={[styles.button, {backgroundColor: theme.accent}]}>
                <Text style={{color: '#FFF', fontWeight: '600'}}>
                  {isSubmitting ? 'Logging in...' : 'Log In'}
                </Text>
              </TouchableOpacity>

              <View style={styles.bottomRow}>
                <Text style={{color: theme.textMuted}}>
                  Don&apos;t have an account?
                </Text>
                <TouchableOpacity
                  onPress={() => navigation.replace('SignUp')}>
                  <Text style={{color: theme.accent, marginLeft: 4}}>
                    Sign up
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </Formik>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  inner: {paddingHorizontal: 24, paddingTop: 80},
  title: {fontSize: 28, fontWeight: '700', marginBottom: 32},
  label: {fontSize: 13, marginBottom: 6},
  input: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 8,
  },
  passwordContainer: {
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 12,
  },
  eyeButton: {
    marginLeft: 8,
  },
  error: {
    color: '#FF5A5F',
    fontSize: 12,
    marginBottom: 4,
  },
  bottomRow: {
    flexDirection: 'row',
    marginTop: 24,
    alignSelf: 'center',
  },
  button: {
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
