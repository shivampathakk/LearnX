// TODO: add code here
import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {fetchUser} from '../api/courses';
import Icon from 'react-native-vector-icons/Feather';
import {useDispatch} from 'react-redux';
import {logout} from '../store/authSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';

const ThemeOption = ({label, icon, active, onPress}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.themeOption,
        {
          backgroundColor: active ? '#3254FF' : 'transparent',
          borderColor: active ? '#3254FF' : '#444A70',
        },
      ]}>
      <Icon
        name={icon}
        size={16}
        color={active ? '#FFFFFF' : '#C0C4E0'}
      />
      <Text
        style={[
          styles.themeOptionLabel,
          {color: active ? '#FFFFFF' : '#C0C4E0'},
        ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export const Account = () => {
  const {theme, colorMode, setColorMode} = useTheme();
  const [user, setUser] = React.useState(null);
  const dispatch = useDispatch();
  const navigation = useNavigation();

  React.useEffect(() => {
    (async () => {
      const u = await fetchUser();
      setUser(u);
    })();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('currentUserId');
    dispatch(logout());
    navigation.reset({
      index: 0,
      routes: [{name: 'Login'}],
    });
  };

  return (
    <ScrollView
      style={{flex: 1, backgroundColor: theme.background}}
      contentContainerStyle={{padding: 24}}>
      <Text style={[styles.title, {color: theme.text}]}>Account</Text>

      <View style={{alignItems: 'center', marginVertical: 24}}>
        <Image
          source={{
            uri:
              user?.avatar ||
              'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
          }}
          style={{width: 80, height: 80, borderRadius: 40}}
        />
        <Text style={{color: theme.text, marginTop: 8, fontWeight: '600'}}>
          {user?.name ?? 'User'}
        </Text>
        <Text style={{color: theme.textMuted, fontSize: 12}}>
          {user?.email ?? ''}
        </Text>
      </View>

      {['Favourite', 'Edit Account', 'Settings and Privacy', 'Help'].map(
        item => (
          <View
            key={item}
            style={[
              styles.row,
              {borderBottomColor: theme.border},
            ]}>
            <Text style={{color: theme.text}}>{item}</Text>
            <Icon name="chevron-right" size={18} color={theme.textMuted} />
          </View>
        ),
      )}

      <View style={{marginTop: 24}}>
        <Text
          style={[
            styles.sectionTitle,
            {color: theme.text, marginBottom: 8},
          ]}>
          Appearance
        </Text>
        <Text style={{color: theme.textMuted, fontSize: 12, marginBottom: 12}}>
          Choose how LearnX looks. Use device theme or set it manually.
        </Text>

        <View style={styles.themeRow}>
          <ThemeOption
            label="System"
            icon="monitor"
            active={colorMode === 'system'}
            onPress={() => setColorMode('system')}
          />
          <ThemeOption
            label="Light"
            icon="sun"
            active={colorMode === 'light'}
            onPress={() => setColorMode('light')}
          />
          <ThemeOption
            label="Dark"
            icon="moon"
            active={colorMode === 'dark'}
            onPress={() => setColorMode('dark')}
          />
        </View>
      </View>

      <View style={{marginTop: 32}}>
        <TouchableOpacity
          onPress={handleLogout}
          style={[
            styles.logoutRow,
            {borderColor: theme.border, backgroundColor: theme.card},
          ]}>
          <Icon name="log-out" size={18} color="#FF5A5F" />
          <Text style={{color: theme.text, marginLeft: 8}}>Log out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  title: {fontSize: 22, fontWeight: '700'},
  row: {
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {fontSize: 16, fontWeight: '600'},
  themeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  themeOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    marginRight: 8,
  },
  themeOptionLabel: {
    fontSize: 13,
    marginLeft: 6,
  },
  logoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
});
