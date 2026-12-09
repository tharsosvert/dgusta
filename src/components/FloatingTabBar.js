import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../tema/cores';

export default function FloatingTabBar({ activeTab, onSelectTab }) {
  const tabs = [
    { key: 'home', iconLib: 'Ionicons', name: 'star-outline' },
    { key: 'dishes', iconLib: 'MaterialCommunityIcons', name: 'silverware-fork-knife' },
    { key: 'restaurants', iconLib: 'MaterialCommunityIcons', name: 'bowl-mix-outline' },
  ];

  return (
    <View style={styles.wrapper}>
      <BlurView intensity={65} tint="light" style={styles.blurContainer}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tabItem, isActive && styles.activeTabCircle]}
              onPress={() => onSelectTab(tab.key)}
              activeOpacity={0.8}
            >
              {tab.iconLib === 'Ionicons' ? (
                <Ionicons
                  name={tab.name}
                  size={24}
                  color={isActive ? COLORS.textDark : '#5C5852'}
                />
              ) : (
                <MaterialCommunityIcons
                  name={tab.name}
                  size={24}
                  color={isActive ? COLORS.textDark : '#5C5852'}
                />
              )}
            </TouchableOpacity>
          );
        })}
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 24,
    left: 42,
    right: 42,
    borderRadius: 35,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.65)',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  blurContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: 'rgba(215, 210, 200, 0.55)',
  },
  tabItem: {
    width: 52,
    height: 44,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTabCircle: {
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.9)',
  },
});
