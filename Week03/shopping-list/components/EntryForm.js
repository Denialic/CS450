import React, { useCallback } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { COLORS } from '../constants/colors';

export default function EntryForm({ value, onChangeText, onAdd }) {
  const handleAddPress = useCallback(() => {
    onAdd();
  }, [onAdd]);

  return (
    <View style={styles.entryForm}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="new item"
        placeholderTextColor={COLORS.mutedText}
        autoCapitalize="none"
        autoCorrect={false}
        style={styles.input}
        onSubmitEditing={onAdd}
        returnKeyType="done"
      />
      <Pressable onPress={handleAddPress} style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}>
        <Text style={styles.addButtonText}>ADD ITEM</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  entryForm: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 6,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: 42,
    backgroundColor: COLORS.inputBg,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    color: COLORS.text,
    fontSize: 15,
  },
  addButton: {
    height: 42,
    backgroundColor: COLORS.primaryBlue,
    borderRadius: 8,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  addButtonPressed: {
    opacity: 0.85,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 0.2,
  },
});

