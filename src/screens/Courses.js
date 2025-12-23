// // TODO: add code here
// import React from 'react';
// import {View, Text, StyleSheet, ScrollView} from 'react-native';
// import {useTheme} from '../context/ThemeContext';
// import {CourseCard} from '../components/CourseCard';
// import {Chip} from '../components/Chip';
// import {useNavigation} from '@react-navigation/native';
// import {useDispatch, useSelector} from 'react-redux';
// import {loadCourses} from '../store/coursesSlice';

// export const Courses = () => {
//   const {theme} = useTheme();
//   const navigation = useNavigation();
//   const dispatch = useDispatch();
//   const {courses, status} = useSelector(state => state.courses);
//   const [activeCategory, setActiveCategory] = React.useState('All');

//   React.useEffect(() => {
//     if (!courses.length) {
//       dispatch(loadCourses());
//     }
//   }, [courses.length, dispatch]);

//   const filteredCourses =
//     activeCategory === 'All'
//       ? courses
//       : courses.filter(c => c.category === activeCategory);

//   return (
//     <View style={{flex: 1, backgroundColor: theme.background}}>
//       <ScrollView contentContainerStyle={{padding: 24}}>
//         <Text style={[styles.title, {color: theme.text}]}>Courses</Text>
//         <Text style={{color: theme.textMuted, marginBottom: 16}}>
//           Learn new skills to improve your career.
//         </Text>

//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           style={{marginBottom: 16}}>
//           {['All', 'Design', 'Painting', 'Coding', 'Music'].map(cat => (
//             <Chip
//               key={cat}
//               label={cat}
//               active={activeCategory === cat}
//               onPress={() => setActiveCategory(cat)}
//             />
//           ))}
//         </ScrollView>

//         {status === 'loading' && (
//           <Text style={{color: theme.textMuted, marginBottom: 8}}>
//             Loading courses...
//           </Text>
//         )}

//         {filteredCourses.map(course => (
//           <CourseCard
//             key={course.id}
//             course={course}
//             onPress={() =>
//               navigation.navigate('CourseDetails', {courseId: course.id})
//             }
//           />
//         ))}
//       </ScrollView>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   title: {fontSize: 24, fontWeight: '700', marginBottom: 4},
// });








import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {useSelector, useDispatch} from 'react-redux';
import {CourseCard} from '../components/CourseCard';
import Icon from 'react-native-vector-icons/Feather';
import {IMAGES} from '../assets/images';
import {loadCourses} from '../store/coursesSlice';

export const Courses = ({navigation}) => {
  const {theme} = useTheme();
  const dispatch = useDispatch();

  const coursesState = useSelector(state => state.courses || {});
  const courses = coursesState.courses || coursesState.allCourses || [];

  const [search, setSearch] = React.useState('');
  const [tab, setTab] = React.useState('All'); // All | Popular | New

  React.useEffect(() => {
    // agar thunk hai to course list load ho jayegi
    if (typeof dispatch === 'function') {
      dispatch(loadCourses && loadCourses());
    }
  }, [dispatch]);

  const filteredCourses = React.useMemo(() => {
    let data = courses;

    if (tab === 'Popular') {
      data = data.filter(c => c.isPopular);
    } else if (tab === 'New') {
      data = data.filter(c => c.isNew);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(
        c =>
          c.title.toLowerCase().includes(q) ||
          (c.teacher && c.teacher.toLowerCase().includes(q)),
      );
    }

    return data;
  }, [courses, tab, search]);

  const renderCourse = ({item}) => (
    <CourseCard
      course={item}
      onPress={() => navigation.navigate('CourseDetails', {courseId: item.id})}
    />
  );

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      {/* header title */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, {color: theme.text}]}>Course</Text>
        <TouchableOpacity
          style={styles.avatarWrap}
          onPress={() => navigation.navigate('Account')}>
          <Image
            source={IMAGES.avatarDefault}
            style={styles.avatar}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* search bar */}
      <View style={styles.searchRow}>
        <View
          style={[
            styles.searchBox,
            {backgroundColor: theme.card, borderColor: theme.border},
          ]}>
          <Icon
            name="search"
            size={18}
            color={theme.textMuted}
            style={{marginRight: 8}}
          />
          <TextInput
            placeholder="Find Course"
            placeholderTextColor={theme.textMuted}
            style={[styles.searchInput, {color: theme.text}]}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <TouchableOpacity
          style={[
            styles.filterBtn,
            {backgroundColor: theme.card, borderColor: theme.border},
          ]}
          onPress={() => navigation.navigate('FilterModal')}>
          <Icon name="sliders" size={18} color={theme.text} />
        </TouchableOpacity>
      </View>

      {/* big category cards Language / Painting */}
      <View style={styles.bigCardsRow}>
        <TouchableOpacity style={styles.bigCard}>
          <Image
            source={IMAGES.homeLanguageCard}
            style={styles.bigCardImage}
            resizeMode="cover"
          />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.bigCard, {marginLeft: 16}]}>
          <Image
            source={IMAGES.homePaintingCard}
            style={styles.bigCardImage}
            resizeMode="cover"
          />
        </TouchableOpacity>
      </View>

      {/* Choice your course / tabs */}
      <View style={styles.choiceHeader}>
        <Text style={[styles.choiceTitle, {color: theme.text}]}>
          Choice your course
        </Text>
      </View>

      <View style={styles.tabsRow}>
        {['All', 'Popular', 'New'].map(label => {
          const isActive =
            (label === 'Popular' && tab === 'Popular') ||
            (label === 'New' && tab === 'New') ||
            (label === 'All' && tab === 'All');

          // figma me "Poular" likha hai, to text same rakhte hain:
          const textLabel =
            label === 'Popular' ? 'Poular' : label;

          return (
            <TouchableOpacity
              key={label}
              style={[
                styles.tabChip,
                isActive && {
                  backgroundColor: theme.accent,
                },
              ]}
              onPress={() => setTab(label)}>
              <Text
                style={[
                  styles.tabText,
                  {color: isActive ? '#FFFFFF' : theme.text},
                ]}>
                {textLabel}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* course list */}
      <FlatList
        data={filteredCourses}
        keyExtractor={item => String(item.id)}
        renderItem={renderCourse}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {fontSize: 24, fontWeight: '700'},
  avatarWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: 'hidden',
  },
  avatar: {width: '100%', height: '100%'},
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginTop: 8,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 12,
    height: 44,
  },
  searchInput: {flex: 1, fontSize: 14},
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: 18,
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  bigCardsRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginTop: 18,
  },
  bigCard: {
    flex: 1,
    height: 112,
    borderRadius: 24,
    overflow: 'hidden',
  },
  bigCardImage: {
    width: '100%',
    height: '100%',
  },
  choiceHeader: {
    paddingHorizontal: 24,
    marginTop: 20,
  },
  choiceTitle: {fontSize: 16, fontWeight: '700'},
  tabsRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginTop: 12,
  },
  tabChip: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 18,
    marginRight: 10,
    backgroundColor: '#E5E7F5',
  },
  tabText: {fontSize: 13, fontWeight: '600'},
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 24,
  },
});
