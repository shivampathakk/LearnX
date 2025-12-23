// // TODO: add code here
// import React from 'react';
// import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
// import {useTheme} from '../context/ThemeContext';

// export const Onboarding1 = ({navigation}) => {
//   const {theme} = useTheme();
//   return (
//     <View style={[styles.container, {backgroundColor: theme.background}]}>
//       <Text style={[styles.title, {color: theme.text}]}>
//         Find the best courses
//       </Text>
//       <Text style={[styles.subtitle, {color: theme.textMuted}]}>
//         Learn anytime anywhere with curated content.
//       </Text>
//       <TouchableOpacity
//         style={styles.next}
//         onPress={() => navigation.navigate('Onboarding2')}>
//         <Text style={{color: '#FFF'}}>Next</Text>
//       </TouchableOpacity>
//       <TouchableOpacity onPress={() => navigation.replace('Login')}>
//         <Text style={{color: theme.textMuted, marginTop: 16}}>Skip</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24},
//   title: {fontSize: 24, fontWeight: '700', textAlign: 'center', marginBottom: 12},
//   subtitle: {fontSize: 14, textAlign: 'center'},
//   next: {
//     marginTop: 32,
//     paddingHorizontal: 32,
//     paddingVertical: 12,
//     backgroundColor: '#3254FF',
//     borderRadius: 18,
//   },
// });








import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {IMAGES} from '../assets/images';

export const Onboarding1 = ({navigation}) => {
  const {theme} = useTheme();

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <View style={styles.top}>
        <Image
          source={IMAGES.onboardingStudyPlan}
          style={styles.illustration}
          resizeMode="contain"
        />
      </View>

      <View style={styles.textBlock}>
        <Text style={[styles.title, {color: theme.text}]}>
          Create your own{'\n'}study plan
        </Text>
        <Text style={[styles.subtitle, {color: theme.textMuted}]}>
          Study according to the study plan, make study more motivated
        </Text>

        <View style={styles.dots}>
          <View style={[styles.dot, {backgroundColor: theme.textMuted}]} />
          <View
            style={[
              styles.dot,
              styles.dotActive,
              {backgroundColor: theme.accent},
            ]}
          />
          <View style={[styles.dot, {backgroundColor: theme.textMuted}]} />
        </View>
      </View>

      <View style={styles.buttonsRow}>
        <TouchableOpacity
          style={[styles.primaryBtn, {backgroundColor: theme.accent}]}
          onPress={() => navigation.replace('SignUp')}>
          <Text style={styles.primaryText}>Sign up</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.secondaryBtn,
            {borderColor: theme.accent, backgroundColor: theme.card},
          ]}
          onPress={() => navigation.replace('Login')}>
          <Text style={[styles.secondaryText, {color: theme.accent}]}>
            Log in
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, paddingHorizontal: 24, paddingTop: 40},
  top: {flex: 3, alignItems: 'center', justifyContent: 'center'},
  illustration: {width: '90%', height: '100%'},
  textBlock: {flex: 2, alignItems: 'center'},
  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  dots: {flexDirection: 'row', marginTop: 16},
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginHorizontal: 4,
    opacity: 0.4,
  },
  dotActive: {
    width: 16,
    borderRadius: 8,
    opacity: 1,
  },
  buttonsRow: {
    flexDirection: 'row',
    marginBottom: 32,
    marginTop: 16,
  },
  primaryBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 22,
    alignItems: 'center',
    marginRight: 8,
  },
  primaryText: {color: '#FFFFFF', fontWeight: '600'},
  secondaryBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 22,
    alignItems: 'center',
    marginLeft: 8,
    borderWidth: 1,
  },
  secondaryText: {fontWeight: '600'},
});
