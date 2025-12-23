// // TODO: add code here
// import React from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   Image,
// } from 'react-native';
// import {useTheme} from '../context/ThemeContext';
// import {fetchUser, clockInToday} from '../api/courses';
// import {useDispatch, useSelector} from 'react-redux';
// import {loadUserCourses, loadRecommendedVideos} from '../store/coursesSlice';
// import {CourseCard} from '../components/CourseCard';
// import {ClockInModal} from '../components/ClockInModal';

// export const Home = ({navigation}) => {
//   const {theme} = useTheme();
//   const [user, setUser] = React.useState(null);
//   const [clockVisible, setClockVisible] = React.useState(false);
//   const dispatch = useDispatch();
//   const {userCourses, recommendedVideos} = useSelector(
//     state => state.courses,
//   );

//   const loadData = async () => {
//     const u = await fetchUser();
//     setUser(u);
//     dispatch(loadUserCourses());
//     dispatch(loadRecommendedVideos());
//   };

//   React.useEffect(() => {
//     loadData();
//   }, []);

//   const handleClockIn = async () => {
//     await clockInToday(14);
//     await loadData();
//     setClockVisible(true);
//   };

//   return (
//     <View style={{flex: 1, backgroundColor: theme.background}}>
//       <ScrollView contentContainerStyle={{padding: 24}}>
//         <View style={styles.headerRow}>
//           <View>
//             <Text style={{color: theme.textMuted, fontSize: 12}}>
//               Welcome back,
//             </Text>
//             <Text style={[styles.title, {color: theme.text}]}>
//               {user?.name || 'Student'}
//             </Text>
//           </View>
//           <Image
//             source={{
//               uri:
//                 user?.avatar ||
//                 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
//             }}
//             style={{width: 40, height: 40, borderRadius: 20}}
//           />
//         </View>

//         <View
//           style={[
//             styles.banner,
//             {backgroundColor: theme.cardDark},
//           ]}>
//           <Text style={{color: '#FFF', fontWeight: '600', fontSize: 16}}>
//             Keep it up!
//           </Text>
//           <Text style={{color: theme.textMuted, fontSize: 12, marginTop: 4}}>
//             You learned {user?.learnedMinutesToday ?? 0} mins today.
//           </Text>
//           <TouchableOpacity
//             onPress={handleClockIn}
//             style={styles.clockBtn}>
//             <Text style={{color: '#FFF', fontSize: 13}}>Clock in</Text>
//           </TouchableOpacity>
//         </View>

//         <Text
//           style={[
//             styles.sectionTitle,
//             {color: theme.text, marginTop: 24},
//           ]}>
//           Learning Plan
//         </Text>

//         {userCourses.map(uc => (
//           <CourseCard
//             key={uc.id}
//             course={uc.course}
//             progress={uc.completedLessons / uc.course.lessons}
//             onPress={() =>
//               navigation.navigate('CourseDetails', {courseId: uc.courseId})
//             }
//           />
//         ))}

//         <Text
//           style={[
//             styles.sectionTitle,
//             {color: theme.text, marginTop: 24},
//           ]}>
//           Recommended for you
//         </Text>

//         {recommendedVideos.map(v => (
//           <View
//             key={v.id}
//             style={[
//               styles.videoCard,
//               {backgroundColor: theme.card},
//             ]}>
//             <Image
//               source={{uri: v.thumbnail}}
//               style={styles.videoThumb}
//             />
//             <View style={{flex: 1}}>
//               <Text style={{color: theme.text}}>{v.title}</Text>
//               <Text style={{color: theme.textMuted, fontSize: 12}}>
//                 {v.teacher} · {v.duration}
//               </Text>
//             </View>
//           </View>
//         ))}
//       </ScrollView>

//       {user && (
//         <ClockInModal
//           visible={clockVisible}
//           onClose={() => setClockVisible(false)}
//           stats={{
//             learnedToday: user?.learnedMinutesToday ?? 0,
//             totalHours: user?.totalHours ?? 0,
//             totalDays: user?.totalDays ?? 0,
//           }}
//         />
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   headerRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   title: {fontSize: 20, fontWeight: '700'},
//   banner: {
//     marginTop: 24,
//     borderRadius: 24,
//     padding: 18,
//   },
//   clockBtn: {
//     marginTop: 14,
//     backgroundColor: '#3254FF',
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     borderRadius: 16,
//     alignSelf: 'flex-start',
//   },
//   sectionTitle: {fontSize: 18, fontWeight: '600'},
//   videoCard: {
//     flexDirection: 'row',
//     borderRadius: 18,
//     padding: 10,
//     marginTop: 8,
//   },
//   videoThumb: {width: 60, height: 60, borderRadius: 12, marginRight: 10},
// });







import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {IMAGES} from '../assets/images';
import Icon from 'react-native-vector-icons/Feather';
import {useSelector} from 'react-redux';
import {ClockInModal} from '../components/ClockInModal';

export const Home = ({navigation}) => {
  const {theme} = useTheme();
  const [clockVisible, setClockVisible] = React.useState(false);

  const user = useSelector(state => state.auth?.user || null);

  // yahan slice ka structure agar change ho to bhi crash na ho
  const myCoursesFromSlice =
    useSelector(
      state =>
        state.courses?.myCourses ||
        state.courses?.userCourses ||
        [],
    ) || [];

  // Figma jaisa dikhane ke liye fallback dummy courses
  const fallbackCourses = [
    {
      id: 'plan-1',
      title: 'Packaging Design',
      completedLessons: 40,
      totalLessons: 48,
    },
    {
      id: 'plan-2',
      title: 'Product Design',
      completedLessons: 6,
      totalLessons: 24,
    },
  ];

  const myCourses =
    myCoursesFromSlice && myCoursesFromSlice.length
      ? myCoursesFromSlice
      : fallbackCourses;

  const learnedToday = user?.learnedMinutesToday ?? 46;
  const goal = user?.dailyGoalMinutes ?? 60;
  const progress = Math.min((learnedToday / goal) * 100, 100);

  const handleClockIn = () => {
    setClockVisible(true);
  };

  return (
    <View style={{flex: 1, backgroundColor: theme.background}}>
      <ScrollView contentContainerStyle={{paddingBottom: 24}}>
        {/* blue header */}
        <View style={[styles.header, {backgroundColor: theme.accent}]}>
          <View style={styles.headerTop}>
            <View>
              <Text style={{color: '#E7EBFF', fontSize: 12}}>
                Hi, {user?.name || 'Kristin'}
              </Text>
              <Text style={styles.headerTitle}>Let&apos;s start learning</Text>
            </View>
            <Image
              source={IMAGES.avatarDefault}
              style={styles.avatar}
              resizeMode="contain"
            />
          </View>

          {/* progress card */}
          <View style={styles.learnCard}>
            <View style={styles.learnHeader}>
              <Text style={styles.learnLabel}>Learned today</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('MyCourses')}>
                <Text style={styles.learnLink}>My courses</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.learnValue}>
              {learnedToday}min
              <Text style={styles.learnGoal}> / {goal}min</Text>
            </Text>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  {width: `${progress}%`},
                ]}
              />
            </View>
          </View>
        </View>

        {/* white content below header */}
        <View style={{paddingHorizontal: 24, marginTop: -36}}>
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, {color: theme.text}]}>
              What do you want to learn today
            </Text>
          </View>

          {/* horizontal banners */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{marginTop: 12}}>
            <TouchableOpacity style={styles.bannerCard}>
              <Image
                source={IMAGES.homeBannerIdea}
                style={styles.bannerImage}
                resizeMode="contain"
              />
              <TouchableOpacity style={styles.bannerButton}>
                <Text style={styles.bannerButtonText}>Get Started</Text>
              </TouchableOpacity>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.bannerCard, {marginLeft: 16}]}>
              <Image
                source={IMAGES.homeBannerTools}
                style={styles.bannerImage}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </ScrollView>

          {/* Learning plan */}
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, {color: theme.text}]}>
              Learning Plan
            </Text>
            <TouchableOpacity>
              <Text style={{color: theme.accent, fontSize: 12}}>more</Text>
            </TouchableOpacity>
          </View>

          {(myCourses || []).map(item => (
            <View
              key={item.id}
              style={[styles.planCard, {backgroundColor: theme.card}]}>
              <View>
                <Text style={[styles.planTitle, {color: theme.text}]}>
                  {item.title}
                </Text>
                <Text
                  style={[styles.planSubtitle, {color: theme.textMuted}]}>
                  Completed {item.completedLessons}/{item.totalLessons}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.planPlay}
                onPress={() =>
                  navigation.navigate('CourseDetails', {
                    courseId: item.id,
                  })
                }>
                <Icon name="play" size={16} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          ))}

          {/* Meetup banner */}
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, {color: theme.text}]}>
              Meetup
            </Text>
          </View>
          <View style={[styles.meetupCard, {backgroundColor: theme.card}]}>
            <Text style={[styles.meetupTitle, {color: theme.text}]}>
              Off-line exchange of learning experience
            </Text>
          </View>

          {/* Clock-in button */}
          <TouchableOpacity
            style={styles.clockButton}
            onPress={handleClockIn}>
            <Icon name="clock" size={18} color="#FFFFFF" />
            <Text style={styles.clockText}>Clocking in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <ClockInModal
        visible={clockVisible}
        onClose={() => setClockVisible(false)}
        stats={{
          learnedToday,
          totalHours: user?.totalHours ?? 468,
          totalDays: user?.totalDays ?? 554,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingTop: 32,
    paddingHorizontal: 24,
    paddingBottom: 32,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 4,
  },
  avatar: {width: 40, height: 40, borderRadius: 20},
  learnCard: {
    marginTop: 24,
    backgroundColor: '#111827',
    borderRadius: 20,
    padding: 16,
  },
  learnHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  learnLabel: {color: '#9CA3C0', fontSize: 12},
  learnLink: {color: '#9CA3C0', fontSize: 12},
  learnValue: {color: '#FFFFFF', fontSize: 20, fontWeight: '700', marginTop: 4},
  learnGoal: {color: '#9CA3C0', fontSize: 12, fontWeight: '400'},
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1F2937',
    marginTop: 10,
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FF784B',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
  },
  sectionTitle: {fontSize: 16, fontWeight: '700'},
  bannerCard: {
    width: 220,
    height: 120,
    borderRadius: 24,
    backgroundColor: '#E3F0FF',
    overflow: 'hidden',
    padding: 16,
    marginTop: 12,
  },
  bannerImage: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 160,
    height: 120,
  },
  bannerButton: {
    backgroundColor: '#FF784B',
    alignSelf: 'flex-start',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 16,
  },
  bannerButtonText: {color: '#FFFFFF', fontWeight: '600'},
  planCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 20,
    padding: 16,
    marginTop: 12,
  },
  planTitle: {fontSize: 15, fontWeight: '600'},
  planSubtitle: {fontSize: 12, marginTop: 4},
  planPlay: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#3254FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  meetupCard: {borderRadius: 20, padding: 16, marginTop: 12},
  meetupTitle: {fontSize: 14, fontWeight: '600'},
  clockButton: {
    flexDirection: 'row',
    alignSelf: 'center',
    backgroundColor: '#3254FF',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 24,
    marginTop: 16,
  },
  clockText: {color: '#FFFFFF', marginLeft: 8},
});
