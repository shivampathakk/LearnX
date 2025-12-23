// TODO: add code here
import React from 'react';
import {TouchableOpacity, Text, StyleSheet} from 'react-native';
import {useTheme} from '../context/ThemeContext';

export const Chip = ({label, active, onPress, style}) => {
  const {theme} = useTheme();
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.chip,
        style,
        {
          backgroundColor: active ? theme.accent : theme.chipBg,
        },
      ]}>
      <Text
        style={{
          color: active ? '#FFFFFF' : theme.textMuted,
          fontSize: 12,
        }}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    marginRight: 8,
  },
});
