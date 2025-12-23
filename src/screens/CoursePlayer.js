// TODO: add code here
import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {fetchLessonsForCourse, fetchCourses} from '../api/courses';
import Video from 'react-native-video';
import Icon from 'react-native-vector-icons/Feather';

export const CoursePlayer = ({route, navigation}) => {
  const {theme} = useTheme();
  const {courseId, lessonId} = route.params;
  const [course, setCourse] = React.useState(null);
  const [lesson, setLesson] = React.useState(null);

  React.useEffect(() => {
    (async () => {
      const courses = await fetchCourses();
      const c = courses.find(x => x.id === courseId);
      setCourse(c);
      const ls = await fetchLessonsForCourse(courseId);
      const l = ls.find(x => x.id === lessonId) || ls[0];
      setLesson(l);
    })();
  }, [courseId, lessonId]);

  if (!course || !lesson) return null;

  return (
    <View style={{flex: 1, backgroundColor: theme.background}}>
      <View style={styles.videoWrapper}>
        <Video
          source={{uri: lesson.videoUrl}}
          style={styles.video}
          controls
          resizeMode="cover"
        />
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backOverlayButton}>
          <Icon name="arrow-left" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={{padding: 24}}>
        <Text style={[styles.title, {color: theme.text}]}>
          {course.title}
        </Text>
        <Text style={{color: theme.textMuted, marginTop: 4}}>
          {lesson.title}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  videoWrapper: {
    width: '100%',
    height: 220,
    backgroundColor: '#000',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  backOverlayButton: {
    position: 'absolute',
    top: 18,
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {fontSize: 18, fontWeight: '700'},
});
