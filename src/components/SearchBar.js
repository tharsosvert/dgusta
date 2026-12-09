import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../tema/cores';

export default function SearchBar({ placeholder, value, onChangeText }) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textMuted}
        value={value}
        onChangeText={onChangeText}
      />
      <Ionicons name="search-outline" size={20} color={COLORS.textMuted} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F7F2',
    borderWidth: 1,
    borderColor: '#D6D0C4',
    borderRadius: 25,
    paddingHorizontal: 18,
    height: 44,
    marginHorizontal: 20,
    marginVertical: 12,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textDark,
  },
});
