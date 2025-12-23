// TODO: add code here
import React from 'react';
import {View, Text, StyleSheet, Modal, TouchableOpacity, Share} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import Icon from 'react-native-vector-icons/Feather';

export const ClockInModal = ({visible, onClose, stats}) => {
  const {theme} = useTheme();

  const onShare = async () => {
    try {
      await Share.share({
        message: `I studied ${stats.learnedToday} minutes today and ${stats.totalHours} total hours on LearnX!`,
      });
    } catch (e) {}
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={[styles.overlay, {backgroundColor: theme.overlay}]}>
        <View style={[styles.card, {backgroundColor: theme.cardDark}]}>
          <Text style={[styles.title, {color: theme.text}]}>Clocking in!</Text>
          <Text style={[styles.subtitle, {color: theme.textMuted}]}>
            GOOD JOB!
          </Text>

          <View style={styles.row}>
            <View>
              <Text style={[styles.label, {color: theme.textMuted}]}>
                Learned today
              </Text>
              <Text style={[styles.value, {color: theme.text}]}>
                {stats.learnedToday} min
              </Text>
            </View>
            <View>
              <Text style={[styles.label, {color: theme.textMuted}]}>
                totally hours
              </Text>
              <Text style={[styles.value, {color: theme.text}]}>
                {Math.round(stats.totalHours)} hrs
              </Text>
            </View>
          </View>

          <View style={{marginTop: 12}}>
            <Text style={[styles.label, {color: theme.textMuted}]}>
              Totally days
            </Text>
            <Text style={[styles.value, {color: theme.text}]}>
              {stats.totalDays} days
            </Text>
          </View>

          <Text
            style={[
              styles.label,
              {color: theme.textMuted, marginTop: 16, marginBottom: 6},
            ]}>
            Record of this week
          </Text>
          <View style={styles.daysRow}>
            {[1, 2, 3, 4, 5, 6, 7].map(d => (
              <View
                key={d}
                style={[
                  styles.dayBubble,
                  {backgroundColor: d <= 4 ? theme.accent : theme.chipBg},
                ]}>
                <Text style={{color: '#fff', fontSize: 12}}>{d}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.shareBtn} onPress={onShare}>
            <Icon name="share-2" size={16} color="#FFFFFF" />
            <Text style={{color: '#fff', fontSize: 15, marginLeft: 8}}>
              Share
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.close} onPress={onClose}>
            <Icon name="x" size={18} color={theme.textMuted} />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  card: {
    width: '80%',
    borderRadius: 22,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  title: {fontSize: 20, fontWeight: '700'},
  subtitle: {fontSize: 12, marginTop: 4},
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 18,
  },
  label: {fontSize: 12},
  value: {fontSize: 18, fontWeight: '700', marginTop: 4},
  daysRow: {flexDirection: 'row', marginTop: 6},
  dayBubble: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 3,
  },
  shareBtn: {
    marginTop: 18,
    backgroundColor: '#3254FF',
    paddingVertical: 10,
    borderRadius: 20,
    paddingHorizontal: 26,
    flexDirection: 'row',
    alignItems: 'center',
  },
  close: {
    marginTop: 18,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#444',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
