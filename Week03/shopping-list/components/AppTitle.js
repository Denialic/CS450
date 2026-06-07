import React from 'react';
import { StyleSheet, Text } from 'react-native';

import { COLORS } from '../constants/colors';

export default function AppTitle() {
  return <Text style={styles.title}>SHOPPING LIST</Text>;
}

const styles = StyleSheet.create({
  title: {
    textAlign: 'center',
    fontWeight: '800',
    fontSize: 18,
    marginTop: 8,
    marginBottom: 10,
    color: COLORS.text,
  },
});

