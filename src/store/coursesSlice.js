// TODO: add code here
import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {
  fetchCourses,
  fetchUserCourses,
  fetchRecommendedVideos,
  fetchLessonsForCourse,
} from '../api/courses';

const initialState = {
  courses: [],
  userCourses: [],
  recommendedVideos: [],
  lessonsByCourseId: {},
  status: 'idle',
  error: null,
};

export const loadCourses = createAsyncThunk('courses/loadCourses', async () => {
  const data = await fetchCourses();
  return data;
});

export const loadUserCourses = createAsyncThunk(
  'courses/loadUserCourses',
  async () => {
    const data = await fetchUserCourses();
    return data;
  },
);

export const loadRecommendedVideos = createAsyncThunk(
  'courses/loadRecommendedVideos',
  async () => {
    const data = await fetchRecommendedVideos();
    return data;
  },
);

export const loadLessonsForCourse = createAsyncThunk(
  'courses/loadLessonsForCourse',
  async courseId => {
    const data = await fetchLessonsForCourse(courseId);
    return {courseId, lessons: data};
  },
);

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(loadCourses.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadCourses.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.courses = action.payload;
      })
      .addCase(loadCourses.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to load courses';
      })
      .addCase(loadUserCourses.fulfilled, (state, action) => {
        state.userCourses = action.payload;
      })
      .addCase(loadRecommendedVideos.fulfilled, (state, action) => {
        state.recommendedVideos = action.payload;
      })
      .addCase(loadLessonsForCourse.fulfilled, (state, action) => {
        const {courseId, lessons} = action.payload;
        state.lessonsByCourseId[String(courseId)] = lessons;
      });
  },
});

export default coursesSlice.reducer;
