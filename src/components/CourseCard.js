// TODO: add code here
import React from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import {useTheme} from '../context/ThemeContext';

export const CourseCard = ({course, onPress, progress}) => {
  const {theme} = useTheme();
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.card, {backgroundColor: theme.card}]}>
      <Image
        source={{uri: course.thumbnail}}
        style={styles.thumb}
        resizeMode="cover"
      />
      <View style={{flex: 1}}>
        <Text style={[styles.title, {color: theme.text}]}>{course.title}</Text>
        <Text style={{color: theme.textMuted, fontSize: 12}}>
          {course.teacher} · {course.hours} hours
        </Text>
        <Text style={{color: theme.accent, marginTop: 4}}>
          ${course.price}
        </Text>
        {typeof progress === 'number' && (
          <Text style={{color: theme.textMuted, fontSize: 11, marginTop: 2}}>
            Progress: {Math.round(progress * 100)}%
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 20,
    padding: 12,
    marginBottom: 12,
  },
  thumb: {
    width: 80,
    height: 80,
    borderRadius: 16,
    marginRight: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
  },
});
