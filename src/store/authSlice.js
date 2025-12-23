// TODO: add code here
import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  token: null,
  currentUserId: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action) {
      state.token = action.payload.token;
      state.currentUserId = action.payload.userId;
    },
    logout(state) {
      state.token = null;
      state.currentUserId = null;
    },
  },
});

export const {setCredentials, logout} = authSlice.actions;
export default authSlice.reducer;
