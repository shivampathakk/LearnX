// TODO: add code here
import React from 'react';
import {TouchableOpacity, Text, StyleSheet} from 'react-native';
import {useTheme} from '../context/ThemeContext';

export const PrimaryButton = ({title, onPress, variant = 'solid', style}) => {
  const {theme} = useTheme();
  const solid = variant === 'solid';

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.btn,
        style,
        {
          backgroundColor: solid ? theme.accent : 'transparent',
          borderColor: theme.accent,
          borderWidth: solid ? 0 : 1,
        },
      ]}>
      <Text
        style={{
          color: solid ? '#FFFFFF' : theme.accent,
          fontWeight: '600',
        }}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
