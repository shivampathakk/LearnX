// TODO: add code here
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  Modal,
  TouchableOpacity,
} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {CourseCard} from '../components/CourseCard';
import {Chip} from '../components/Chip';
import {FilterModal} from './FilterModal';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';
import {useDispatch, useSelector} from 'react-redux';
import {loadCourses} from '../store/coursesSlice';

const defaultFilters = {
  categories: [],
  minPrice: 0,
  maxPrice: 1000,
  duration: null,
};

export const Search = () => {
  const {theme} = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {courses} = useSelector(state => state.courses);

  const [query, setQuery] = React.useState('Product Design');
  const [filters, setFilters] = React.useState(defaultFilters);
  const [filterVisible, setFilterVisible] = React.useState(false);

  React.useEffect(() => {
    if (!courses.length) {
      dispatch(loadCourses());
    }
  }, [courses.length, dispatch]);

  const filteredCourses = courses.filter(c => {
    const matchesQuery = c.title
      .toLowerCase()
      .includes(query.toLowerCase().trim());
    const matchesCategory =
      !filters.categories.length || filters.categories.includes(c.category);
    const matchesPrice =
      c.price >= filters.minPrice && c.price <= filters.maxPrice;
    let matchesDuration = true;
    if (filters.duration === '3-8') matchesDuration = c.hours <= 8;
    if (filters.duration === '8-14')
      matchesDuration = c.hours > 8 && c.hours <= 14;
    if (filters.duration === '14-20')
      matchesDuration = c.hours > 14 && c.hours <= 20;
    if (filters.duration === '20-24') matchesDuration = c.hours > 20;
    return matchesQuery && matchesCategory && matchesPrice && matchesDuration;
  });

  return (
    <View style={{flex: 1, backgroundColor: theme.background}}>
      <ScrollView contentContainerStyle={{padding: 24}}>
        <Text style={[styles.title, {color: theme.text}]}>Search</Text>
        <View style={styles.searchRow}>
          <TextInput
            style={[
              styles.searchInput,
              {backgroundColor: theme.card, color: theme.text},
            ]}
            value={query}
            onChangeText={setQuery}
            placeholder="Product Design"
            placeholderTextColor={theme.textMuted}
          />
          <TouchableOpacity
            style={[styles.filterBtn, {backgroundColor: theme.cardDark}]}
            onPress={() => setFilterVisible(true)}>
            <Icon name="sliders" size={20} color={theme.text} />
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{marginTop: 16}}>
          {['Visual identity', 'Painting', 'Coding', 'Writing'].map(cat => (
            <Chip
              key={cat}
              label={cat}
              active={filters.categories.includes(cat)}
              onPress={() =>
                setFilters(prev => {
                  const exists = prev.categories.includes(cat);
                  return {
                    ...prev,
                    categories: exists
                      ? prev.categories.filter(c => c !== cat)
                      : [...prev.categories, cat],
                  };
                })
              }
            />
          ))}
        </ScrollView>

        <Text
          style={[
            styles.resultsLabel,
            {color: theme.text, marginTop: 20, marginBottom: 12},
          ]}>
          Results
        </Text>

        {filteredCourses.map(c => (
          <CourseCard
            key={c.id}
            course={c}
            onPress={() =>
              navigation.navigate('CourseDetails', {courseId: c.id})
            }
          />
        ))}
      </ScrollView>

      <Modal visible={filterVisible} transparent animationType="slide">
        <FilterModal
          filters={filters}
          onClose={() => setFilterVisible(false)}
          onApply={f => {
            setFilters(f);
            setFilterVisible(false);
          }}
          onClear={() => setFilters(defaultFilters)}
        />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: 24, fontWeight: '700', marginBottom: 12},
  searchRow: {flexDirection: 'row', alignItems: 'center'},
  searchInput: {
    flex: 1,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  filterBtn: {
    marginLeft: 10,
    padding: 10,
    borderRadius: 16,
  },
  resultsLabel: {fontSize: 16, fontWeight: '600'},
});
