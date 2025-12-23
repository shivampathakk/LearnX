// TODO: add code here
import api from './client';
import AsyncStorage from '@react-native-async-storage/async-storage';

const getCurrentUserId = async () => {
  const stored = await AsyncStorage.getItem('currentUserId');
  if (stored) return parseInt(stored, 10);
  return 1;
};

export const fetchUser = async () => {
  const userId = await getCurrentUserId();
  const res = await api.get(`/users/${userId}`);
  return res.data;
};

export const fetchCourses = async () => {
  const res = await api.get('/courses');
  return res.data;
};

export const fetchCourse = async id => {
  const res = await api.get(`/courses/${id}`);
  return res.data;
};

export const fetchUserCourses = async () => {
  const userId = await getCurrentUserId();
  const res = await api.get('/userCourses', {
    params: {_expand: 'course', userId},
  });
  return res.data;
};

export const fetchLessonsForCourse = async courseId => {
  const res = await api.get('/lessons', {params: {courseId}});
  return res.data;
};

export const fetchRecommendedVideos = async () => {
  const courses = await fetchCourses();
  return courses.map(c => ({
    id: c.id,
    title: c.title,
    teacher: c.teacher,
    thumbnail: c.thumbnail,
    duration: `${c.hours} hours`,
  }));
};

export const findUserByEmail = async email => {
  const res = await api.get('/users', {params: {email}});
  const list = res.data;
  return list.length ? list[0] : null;
};

export const registerUser = async ({name, email, password}) => {
  const res = await api.post('/users', {
    name,
    email,
    password,
    avatar:
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
    learnedMinutesToday: 0,
    dailyGoalMinutes: 60,
    totalHours: 0,
    totalDays: 0,
  });
  return res.data;
};

export const purchaseCourse = async courseId => {
  const userId = await getCurrentUserId();
  const res = await api.post('/userCourses', {
    userId,
    courseId,
    completedLessons: 0,
  });
  return res.data;
};

export const clockInToday = async (extraMinutes = 10) => {
  const userId = await getCurrentUserId();
  const userRes = await api.get(`/users/${userId}`);
  const user = userRes.data;
  const updated = {
    ...user,
    learnedMinutesToday: (user.learnedMinutesToday || 0) + extraMinutes,
    totalHours: (user.totalHours || 0) + extraMinutes / 60,
    totalDays: (user.totalDays || 0) + 1,
  };
  const res = await api.put(`/users/${userId}`, updated);
  return res.data;
};
