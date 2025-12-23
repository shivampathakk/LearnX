// TODO: add code here
import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {PrimaryButton} from '../components/PrimaryButton';
import {useTheme} from '../context/ThemeContext';
import Icon from 'react-native-vector-icons/Feather';

export const PaymentSuccess = ({navigation, route}) => {
  const {theme} = useTheme();
  const {courseId} = route.params;

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <View style={styles.headerRow}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}>
          <Icon name="arrow-left" size={20} color={theme.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.centerContent}>
        <View style={styles.iconCircle}>
          <Icon name="check" size={32} color="#FFFFFF" />
        </View>

        <Text style={[styles.title, {color: theme.text}]}>
          Successful purchase!
        </Text>
        <Text style={[styles.subtitle, {color: theme.textMuted}]}>
          Your course is now available in My courses.
        </Text>

        <View style={{width: '70%', marginTop: 24}}>
          <PrimaryButton
            title="Start learning"
            onPress={() => {
              navigation.reset({
                index: 0,
                routes: [{name: 'MainTabs'}],
              });
            }}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  headerRow: {
    paddingTop: 18,
    paddingHorizontal: 16,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {fontSize: 20, fontWeight: '700', marginBottom: 6},
  subtitle: {fontSize: 14, textAlign: 'center'},
});
