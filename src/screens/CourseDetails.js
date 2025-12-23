// TODO: add code here
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {
  fetchCourse,
  fetchLessonsForCourse,
  purchaseCourse,
} from '../api/courses';
import {PrimaryButton} from '../components/PrimaryButton';
import Icon from 'react-native-vector-icons/Feather';

export const CourseDetails = ({route, navigation}) => {
  const {theme} = useTheme();
  const {courseId} = route.params;
  const [course, setCourse] = React.useState(null);
  const [lessons, setLessons] = React.useState([]);

  React.useEffect(() => {
    (async () => {
      const [c, l] = await Promise.all([
        fetchCourse(courseId),
        fetchLessonsForCourse(courseId),
      ]);
      setCourse(c);
      setLessons(l);
    })();
  }, [courseId]);

  const onBuyNow = async () => {
    try {
      await purchaseCourse(courseId);
      navigation.navigate('PaymentSuccess', {courseId});
    } catch (e) {
      console.warn('Purchase failed', e);
    }
  };

  if (!course) return null;

  return (
    <View style={{flex: 1, backgroundColor: theme.background}}>
      <StatusBar barStyle="light-content" />
      <View
        style={[
          styles.hero,
          {backgroundColor: course.color || '#FFE4EC'},
        ]}>
        <View style={styles.heroHeaderRow}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.iconButton}>
            <Icon name="arrow-left" size={20} color="#111427" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Icon name="heart" size={20} color="#111427" />
          </TouchableOpacity>
        </View>

        {course.tag ? (
          <View style={styles.tag}>
            <Text style={styles.tagText}>{course.tag}</Text>
          </View>
        ) : null}
        <Text style={styles.heroTitle}>{course.title}</Text>
      </View>

      <ScrollView
        style={{flex: 1}}
        contentContainerStyle={{paddingHorizontal: 24, paddingBottom: 24}}>
        <View style={{paddingTop: 16}}>
          <View style={styles.titleRow}>
            <Text style={[styles.courseTitle, {color: theme.text}]}>
              {course.title}
            </Text>
            <Text style={[styles.price, {color: '#3254FF'}]}>
              ${course.price.toFixed(2)}
            </Text>
          </View>
          <Text style={{color: theme.textMuted, marginBottom: 8}}>
            {course.hours}h · {course.lessons} Lessons
          </Text>

          <Text style={[styles.sectionTitle, {color: theme.text}]}>
            About this course
          </Text>
          <Text
            style={{
              color: theme.textMuted,
              lineHeight: 20,
              marginTop: 6,
              marginBottom: 12,
            }}>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium...
          </Text>

          {lessons.map(lesson => (
            <TouchableOpacity
              key={lesson.id}
              style={[
                styles.lessonRow,
                {backgroundColor: theme.cardDark},
              ]}
              disabled={lesson.locked}
              onPress={() =>
                navigation.navigate('CoursePlayer', {
                  courseId,
                  lessonId: lesson.id,
                })
              }>
              <Text style={[styles.lessonIndex, {color: theme.textMuted}]}>
                {`${lesson.order}`.padStart(2, '0')}
              </Text>
              <View style={{flex: 1}}>
                <Text style={{color: theme.text}}>{lesson.title}</Text>
                <Text style={{color: theme.textMuted, fontSize: 12}}>
                  {lesson.duration} mins
                </Text>
              </View>
              <View
                style={[
                  styles.playBubble,
                  {
                    backgroundColor: lesson.locked
                      ? theme.chipBg
                      : '#3254FF',
                  },
                ]}>
                <Icon
                  name={lesson.locked ? 'lock' : 'play'}
                  size={16}
                  color={lesson.locked ? theme.textMuted : '#FFFFFF'}
                />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <PrimaryButton title="Buy Now" onPress={onBuyNow} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  hero: {
    height: 220,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 18,
    justifyContent: 'flex-end',
  },
  heroHeaderRow: {
    position: 'absolute',
    top: 18,
    left: 24,
    right: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tag: {
    backgroundColor: '#FFEB3B',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  tagText: {fontSize: 11, fontWeight: '600'},
  heroTitle: {fontSize: 22, fontWeight: '700'},
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  courseTitle: {fontSize: 20, fontWeight: '700'},
  price: {fontSize: 20, fontWeight: '700'},
  sectionTitle: {fontSize: 16, fontWeight: '600'},
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginTop: 8,
  },
  lessonIndex: {marginRight: 12, fontWeight: '600'},
  playBubble: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomBar: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 16,
  },
});
