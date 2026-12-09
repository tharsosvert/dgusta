import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../tema/cores';

export default function AuthHeader({ onBack }) {
  return (
    <View style={styles.topBanner}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Ionicons name="arrow-back" size={24} color={COLORS.navy} />
      </TouchableOpacity>

      <View style={styles.bigLogoBox}>
        <MaterialCommunityIcons name="silverware-fork-knife" size={28} color={COLORS.accentOrange} />
      </View>
      <Text style={styles.bigLogoText}>
        D<Text style={{ color: COLORS.accentOrange }}>’</Text>gusta
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  topBanner: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 20,
    backgroundColor: COLORS.primary,
  },
  backBtn: {
    position: 'absolute',
    top: 48,
    left: 20,
    padding: 4,
  },
  bigLogoBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    borderWidth: 3.5,
    borderColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  bigLogoText: {
    fontSize: 34,
    fontWeight: '900',
    color: COLORS.navy,
  },
});
