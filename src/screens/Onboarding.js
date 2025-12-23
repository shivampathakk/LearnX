// // src/screens/Onboarding.js
// import React, {useRef, useState} from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   TouchableOpacity,
//   ScrollView,
//   Dimensions,
// } from 'react-native';
// import {useTheme} from '../context/ThemeContext';
// import {IMAGES} from '../assets/images';

// const {width} = Dimensions.get('window');

// const SLIDES = [
//   {
//     key: '1',
//     image: IMAGES.onboardingQuickLearning,
//     title: 'Quick and easy\nlearning',
//     subtitle:
//       'Easy and fast learning at any time to help you improve various skills',
//   },
//   {
//     key: '2',
//     image: IMAGES.onboardingTrialCourses,
//     title: 'Numerous free\ntrial courses',
//     subtitle: 'Free courses for you to find your way to learning',
//   },
//   {
//     key: '3',
//     image: IMAGES.onboardingStudyPlan,
//     title: 'Create your own\nstudy plan',
//     subtitle:
//       'Study according to the study plan, make study more motivated',
//   },
// ];

// export const Onboarding = ({navigation}) => {
//   const {theme} = useTheme();
//   const [index, setIndex] = useState(0);
//   const scrollRef = useRef(null);

//   const onScrollEnd = e => {
//     const x = e.nativeEvent.contentOffset.x;
//     const newIndex = Math.round(x / width);
//     setIndex(newIndex);
//   };

//   const goToSlide = nextIndex => {
//     if (!scrollRef.current) return;
//     scrollRef.current.scrollTo({x: nextIndex * width, animated: true});
//     setIndex(nextIndex);
//   };

//   const handleSkip = () => {
//     navigation.replace('Login');
//   };

//   const handleSignup = () => navigation.replace('SignUp');
//   const handleLogin = () => navigation.replace('Login');

//   return (
//     <View style={[styles.container, {backgroundColor: theme.background}]}>
//       {/* Skip button top right */}
//       <View style={styles.topBar}>
//         <TouchableOpacity onPress={handleSkip}>
//           <Text style={{color: theme.textMuted}}>Skip</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Carousel */}
//       <ScrollView
//         ref={scrollRef}
//         horizontal
//         pagingEnabled
//         showsHorizontalScrollIndicator={false}
//         onMomentumScrollEnd={onScrollEnd}
//         contentContainerStyle={{alignItems: 'center'}}>
//         {SLIDES.map(item => (
//           <View key={item.key} style={{width, paddingHorizontal: 24}}>
//             <View style={styles.imageWrap}>
//               <Image
//                 source={item.image}
//                 style={styles.image}
//                 resizeMode="contain"
//               />
//             </View>

//             <View style={styles.textWrap}>
//               <Text style={[styles.title, {color: theme.text}]}>
//                 {item.title}
//               </Text>
//               <Text style={[styles.subtitle, {color: theme.textMuted}]}>
//                 {item.subtitle}
//               </Text>
//             </View>
//           </View>
//         ))}
//       </ScrollView>

//       {/* dots */}
//       <View style={styles.dotsRow}>
//         {SLIDES.map((s, i) => {
//           const active = i === index;
//           return (
//             <TouchableOpacity
//               key={s.key}
//               style={[
//                 styles.dot,
//                 active && [styles.dotActive, {backgroundColor: theme.accent}],
//               ]}
//               onPress={() => goToSlide(i)}
//             />
//           );
//         })}
//       </View>

//       {/* bottom buttons same har slide pe */}
//       <View style={styles.buttonsRow}>
//         <TouchableOpacity
//           style={[styles.primaryBtn, {backgroundColor: theme.accent}]}
//           onPress={handleSignup}>
//           <Text style={styles.primaryText}>Sign up</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[
//             styles.secondaryBtn,
//             {borderColor: theme.accent, backgroundColor: theme.card},
//           ]}
//           onPress={handleLogin}>
//           <Text style={[styles.secondaryText, {color: theme.accent}]}>
//             Log in
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {flex: 1},
//   topBar: {
//     paddingTop: 40,
//     paddingHorizontal: 24,
//     alignItems: 'flex-end',
//   },
//   imageWrap: {
//     height: 280,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: 8,
//   },
//   image: {
//     width: '90%',
//     height: '100%',
//   },
//   textWrap: {
//     marginTop: 24,
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: '700',
//     textAlign: 'center',
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 14,
//     textAlign: 'center',
//     lineHeight: 20,
//   },
//   dotsRow: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginTop: 16,
//   },
//   dot: {
//     width: 6,
//     height: 6,
//     borderRadius: 3,
//     backgroundColor: '#D1D5DB',
//     marginHorizontal: 4,
//     opacity: 0.5,
//   },
//   dotActive: {
//     width: 16,
//     borderRadius: 8,
//     opacity: 1,
//   },
//   buttonsRow: {
//     flexDirection: 'row',
//     paddingHorizontal: 24,
//     marginBottom: 32,
//     marginTop: 24,
//   },
//   primaryBtn: {
//     flex: 1,
//     paddingVertical: 14,
//     borderRadius: 22,
//     alignItems: 'center',
//     marginRight: 8,
//   },
//   primaryText: {color: '#FFFFFF', fontWeight: '600'},
//   secondaryBtn: {
//     flex: 1,
//     paddingVertical: 14,
//     borderRadius: 22,
//     alignItems: 'center',
//     marginLeft: 8,
//     borderWidth: 1,
//   },
//   secondaryText: {fontWeight: '600'},
// });






// src/screens/Onboarding.js
import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {IMAGES} from '../assets/images';
import {SafeAreaView} from 'react-native-safe-area-context';

const {width} = Dimensions.get('window');
const AUTO_INTERVAL = 2000; // 3 seconds

const SLIDES = [
  {
    key: '1',
    image: IMAGES.onboardingQuickLearning,
    title: 'Quick and easy\nlearning',
    subtitle:
      'Easy and fast learning at any time to help you improve various skills',
  },
  {
    key: '2',
    image: IMAGES.onboardingTrialCourses,
    title: 'Numerous free\ntrial courses',
    subtitle: 'Free courses for you to find your way to learning',
  },
  {
    key: '3',
    image: IMAGES.onboardingStudyPlan,
    title: 'Create your own\nstudy plan',
    subtitle:
      'Study according to the study plan, make study more motivated',
  },
];

export const Onboarding = ({navigation}) => {
  const {theme} = useTheme();
  const [index, setIndex] = useState(0);
  const scrollRef = useRef(null);

  const onScrollEnd = e => {
    const x = e.nativeEvent.contentOffset.x;
    const newIndex = Math.round(x / width);
    setIndex(newIndex);
  };

  const goToSlide = nextIndex => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTo({x: nextIndex * width, animated: true});
    setIndex(nextIndex);
  };

  // 🔁 Auto-slide every 3 seconds (loop)
  useEffect(() => {
    const id = setInterval(() => {
      setIndex(prev => {
        const next = prev === SLIDES.length - 1 ? 0 : prev + 1;
        if (scrollRef.current) {
          scrollRef.current.scrollTo({
            x: next * width,
            animated: true,
          });
        }
        return next;
      });
    }, AUTO_INTERVAL);

    return () => clearInterval(id); // cleanup on unmount
  }, []);

  const handleSkip = () => {
    navigation.replace('Login');
  };

  const handleSignup = () => navigation.replace('SignUp');
  const handleLogin = () => navigation.replace('Login');

  return (
    <SafeAreaView style={{flex: 1}}>
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      {/* Skip button top right */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={handleSkip}>
          <Text style={{color: theme.textMuted}}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Carousel */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScrollEnd}
        contentContainerStyle={{alignItems: 'center'}}>
        {SLIDES.map(item => (
          <View key={item.key} style={{width, paddingHorizontal: 24}}>
            <View style={styles.imageWrap}>
              <Image
                source={item.image}
                style={styles.image}
                resizeMode="contain"
              />
            </View>

            <View style={styles.textWrap}>
              <Text style={[styles.title, {color: theme.text}]}>
                {item.title}
              </Text>
              <Text style={[styles.subtitle, {color: theme.textMuted}]}>
                {item.subtitle}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* dots */}
      <View style={styles.dotsRow}>
        {SLIDES.map((s, i) => {
          const active = i === index;
          return (
            <TouchableOpacity
              key={s.key}
              style={[
                styles.dot,
                active && [styles.dotActive, {backgroundColor: theme.accent}],
              ]}
              onPress={() => goToSlide(i)}
            />
          );
        })}
      </View>

      {/* bottom buttons */}
      <View style={styles.buttonsRow}>
        <TouchableOpacity
          style={[styles.primaryBtn, {backgroundColor: theme.accent}]}
          onPress={handleSignup}>
          <Text style={styles.primaryText}>Sign up</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.secondaryBtn,
            {borderColor: theme.accent, backgroundColor: theme.card},
          ]}
          onPress={handleLogin}>
          <Text style={[styles.secondaryText, {color: theme.accent}]}>
            Log in
          </Text>
        </TouchableOpacity>
      </View>
    </View>
    </SafeAreaView>
  );
  
};

const styles = StyleSheet.create({
  container: {flex: 1},
  topBar: {
    paddingTop: 40,
    paddingHorizontal: 24,
    alignItems: 'flex-end',
  },
  imageWrap: {
    height: 280,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  image: {
    width: '90%',
    height: '100%',
  },
  textWrap: {
    marginTop: 24,
    alignItems: 'center',
  },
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
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 4,
    opacity: 0.5,
  },
  dotActive: {
    width: 16,
    borderRadius: 8,
    opacity: 1,
  },
  buttonsRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 32,
    marginTop: 24,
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
