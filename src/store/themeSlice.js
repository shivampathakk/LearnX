// TODO: add code here
import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  colorMode: 'system', // 'system' | 'light' | 'dark'
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setColorMode(state, action) {
      state.colorMode = action.payload;
    },
  },
});

export const {setColorMode} = themeSlice.actions;
export default themeSlice.reducer;
