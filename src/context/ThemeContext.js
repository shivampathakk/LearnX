// TODO: add code here
import React, {createContext, useContext} from 'react';
import {useColorScheme} from 'react-native';
import {darkTheme, lightTheme} from '../theme/colors';
import {useSelector, useDispatch} from 'react-redux';
import {setColorMode} from '../store/themeSlice';

const ThemeContext = createContext({
  theme: lightTheme,
  colorMode: 'system',
  setColorMode: () => {},
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({children}) => {
  const systemScheme = useColorScheme();
  const dispatch = useDispatch();
  const colorMode = useSelector(state => state.theme.colorMode);

  const effectiveScheme =
    colorMode === 'system' ? systemScheme || 'light' : colorMode;

  const theme = effectiveScheme === 'dark' ? darkTheme : lightTheme;

  const setMode = mode => {
    dispatch(setColorMode(mode));
  };

  const toggleTheme = () => {
    const current =
      colorMode === 'system' ? systemScheme || 'light' : colorMode;
    const next = current === 'light' ? 'dark' : 'light';
    dispatch(setColorMode(next));
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        colorMode,
        setColorMode: setMode,
        toggleTheme,
      }}>
      {children}
    </ThemeContext.Provider>
  );
};
