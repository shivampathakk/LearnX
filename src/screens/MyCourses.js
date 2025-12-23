// TODO: add code here
import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {CourseCard} from '../components/CourseCard';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {loadUserCourses} from '../store/coursesSlice';

export const MyCourses = () => {
  const {theme} = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {userCourses} = useSelector(state => state.courses);

  React.useEffect(() => {
    dispatch(loadUserCourses());
  }, [dispatch]);

  return (
    <View style={{flex: 1, backgroundColor: theme.background}}>
      <ScrollView contentContainerStyle={{padding: 24}}>
        <Text style={[styles.title, {color: theme.text}]}>My Courses</Text>
        <Text style={{color: theme.textMuted, marginBottom: 12}}>
          Continue where you left off.
        </Text>

        {userCourses.length === 0 && (
          <Text style={{color: theme.textMuted, marginTop: 20}}>
            You haven&apos;t purchased any course yet.
          </Text>
        )}

        {userCourses.map(uc => (
          <CourseCard
            key={uc.id}
            course={uc.course}
            progress={uc.completedLessons / uc.course.lessons}
            onPress={() =>
              navigation.navigate('CourseDetails', {courseId: uc.courseId})
            }
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: 24, fontWeight: '700'},
});
