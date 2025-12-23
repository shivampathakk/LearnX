// // TODO: add code here
// import React from 'react';
// import {View, Text, StyleSheet} from 'react-native';
// import {useTheme} from '../context/ThemeContext';

// export const EmptyState = ({title, subtitle}) => {
//   const {theme} = useTheme();
//   return (
//     <View style={styles.container}>
//       <Text style={[styles.title, {color: theme.text}]}>{title}</Text>
//       {subtitle ? (
//         <Text style={{color: theme.textMuted, textAlign: 'center'}}>
//           {subtitle}
//         </Text>
//       ) : null}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {alignItems: 'center', marginTop: 40},
//   title: {fontSize: 18, fontWeight: '600', marginBottom: 6},
// });





import React from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {IMAGES} from '../assets/images';

export const EmptyState = ({type, title, subtitle, buttonLabel, onPress}) => {
  const {theme} = useTheme();

  const image =
    type === 'products'
      ? IMAGES.emptyProducts
      : type === 'videos'
      ? IMAGES.emptyVideos
      : type === 'network'
      ? IMAGES.emptyNetwork
      : IMAGES.emptyGeneric;

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <Image source={image} style={styles.image} resizeMode="contain" />
      <Text style={[styles.title, {color: theme.text}]}>
        {title || 'Nothing here'}
      </Text>
      {!!subtitle && (
        <Text style={[styles.subtitle, {color: theme.textMuted}]}>
          {subtitle}
        </Text>
      )}
      {buttonLabel && (
        <TouchableOpacity
          onPress={onPress}
          style={[styles.button, {backgroundColor: theme.accent}]}>
          <Text style={styles.buttonText}>{buttonLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  image: {width: 180, height: 180, marginBottom: 24},
  title: {fontSize: 18, fontWeight: '600'},
  subtitle: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
    paddingHorizontal: 32,
  },
  button: {
    marginTop: 24,
    borderRadius: 22,
    paddingHorizontal: 32,
    paddingVertical: 12,
  },
  buttonText: {color: '#FFFFFF', fontWeight: '600'},
});
