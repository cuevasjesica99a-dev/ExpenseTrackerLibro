import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function StatsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.box1} />
      <View style={styles.box2} />
      <View style={styles.box3} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  box1: { width: 80, height: 80, backgroundColor: '#FFCDD2' },
  box2: { width: 80, height: 80, backgroundColor: '#C8E6C9' },
  box3: { width: 80, height: 80, backgroundColor: '#BBDEFB' },
});