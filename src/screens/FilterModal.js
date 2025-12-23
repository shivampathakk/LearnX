// TODO: add code here
import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {Chip} from '../components/Chip';
import {PrimaryButton} from '../components/PrimaryButton';
import Icon from 'react-native-vector-icons/Feather';

export const FilterModal = ({filters, onApply, onClear, onClose}) => {
  const {theme} = useTheme();
  const [local, setLocal] = React.useState(filters);

  const setDuration = d =>
    setLocal(prev => ({
      ...prev,
      duration: d,
    }));

  return (
    <View style={[styles.overlay, {backgroundColor: theme.overlay}]}>
      <View style={[styles.sheet, {backgroundColor: theme.cardDark}]}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose}>
            <Icon name="x" size={20} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.title, {color: theme.text}]}>
            Search Filter
          </Text>
          <View style={{width: 24}} />
        </View>

        <Text style={[styles.sectionLabel, {color: theme.text}]}>
          Categories
        </Text>
        <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
          {['Design', 'Painting', 'Coding', 'Music', 'Visual identity', 'Mathematics'].map(
            cat => (
              <Chip
                key={cat}
                label={cat}
                active={local.categories.includes(cat)}
                onPress={() =>
                  setLocal(prev => {
                    const exists = prev.categories.includes(cat);
                    return {
                      ...prev,
                      categories: exists
                        ? prev.categories.filter(c => c !== cat)
                        : [...prev.categories, cat],
                    };
                  })
                }
                style={{marginBottom: 8}}
              />
            ),
          )}
        </View>

        <Text style={[styles.sectionLabel, {color: theme.text}]}>Price</Text>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Text style={{color: theme.textMuted}}>${local.minPrice}</Text>
          <Text style={{color: theme.textMuted}}>${local.maxPrice}</Text>
        </View>

        <Text style={[styles.sectionLabel, {color: theme.text}]}>Duration</Text>
        <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
          {[
            {label: '3–8 Hours', value: '3-8'},
            {label: '8–14 Hours', value: '8-14'},
            {label: '14–20 Hours', value: '14-20'},
            {label: '20–24 Hours', value: '20-24'},
            {label: '24–30 Hours', value: '24-30'},
          ].map(d => (
            <Chip
              key={d.value}
              label={d.label}
              active={local.duration === d.value}
              onPress={() => setDuration(d.value)}
              style={{marginBottom: 8}}
            />
          ))}
        </View>

        <View style={styles.footer}>
          <PrimaryButton
            title="Clear"
            variant="outline"
            onPress={() => {
              onClear();
              onClose();
            }}
            style={{flex: 1, marginRight: 8}}
          />
          <PrimaryButton
            title="Apply Filter"
            onPress={() => onApply(local)}
            style={{flex: 2, marginLeft: 8}}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {flex: 1, justifyContent: 'flex-end'},
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {fontSize: 18, fontWeight: '700'},
  sectionLabel: {fontSize: 15, fontWeight: '600', marginTop: 12},
  footer: {flexDirection: 'row', marginTop: 24},
});
