import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../tema/cores';

export default function Header({ isLoggedIn, userName, onProfilePress }) {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.logoWrapper}>
        <View style={styles.logoBadge}>
          <MaterialCommunityIcons name="silverware-fork-knife" size={16} color={COLORS.accentOrange} />
        </View>
        <Text style={styles.logoText}>
          D<Text style={{ color: COLORS.accentOrange }}>’</Text>gusta
        </Text>
      </View>

      <View style={styles.rightSection}>
        {isLoggedIn && (
          <TouchableOpacity style={styles.bellButton}>
            <Ionicons name="notifications-outline" size={24} color={COLORS.textDark} />
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.userSection} onPress={onProfilePress}>
          <View style={styles.welcomeTexts}>
            <Text style={styles.welcomeTitle}>Bem-vindo,</Text>
            <Text style={styles.welcomeSubtitle} numberOfLines={1}>
              {isLoggedIn ? userName || 'Usuário Logado' : 'Visitante Deslogado'}
            </Text>
          </View>
          <Ionicons name="person-circle-outline" size={42} color={COLORS.textDark} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: COLORS.primary,
    paddingTop: 48,
    paddingBottom: 24,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoBadge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 2.5,
    borderColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  logoText: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.navy,
    letterSpacing: -0.5,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bellButton: {
    marginRight: 10,
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  welcomeTexts: {
    alignItems: 'flex-end',
    marginRight: 6,
    maxWidth: 115,
  },
  welcomeTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  welcomeSubtitle: {
    fontSize: 11,
    color: COLORS.textDark,
  },
});
