import React, { useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { COLORS } from '../constants/colors';

export default function ShoppingItemRow({ item, onToggleDone, onDelete }) {
  const handleToggle = useCallback(() => {
    onToggleDone(item.id);
  }, [item.id, onToggleDone]);

  const handleLongPressDelete = useCallback(() => {
    onDelete(item.id);
  }, [item.id, onDelete]);

  const handleDeletePress = useCallback(
    (e) => {
      // Prevent the delete button press from also toggling the row.
      if (e?.stopPropagation) e.stopPropagation();
      onDelete(item.id);
    },
    [item.id, onDelete],
  );

  return (
    <Pressable
      onPress={handleToggle}
      onLongPress={handleLongPressDelete}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      <View style={styles.rowLeft}>
        <MaterialIcons
          name={item.done ? 'check-box' : 'check-box-outline-blank'}
          size={24}
          color={item.done ? COLORS.primaryBlue : COLORS.text}
        />
        <Text style={[styles.itemText, item.done && styles.itemTextDone]} numberOfLines={1}>
          {item.text}
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Delete item"
        onPress={handleDeletePress}
        style={({ pressed }) => [styles.deleteButton, pressed && styles.deleteButtonPressed]}
      >
        <MaterialIcons name="delete-outline" size={20} color={COLORS.deleteIcon} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.row,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  rowPressed: {
    opacity: 0.9,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    paddingRight: 8,
  },
  itemText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '600',
    flexShrink: 1,
  },
  itemTextDone: {
    color: COLORS.mutedText,
    textDecorationLine: 'line-through',
  },
  deleteButton: {
    padding: 6,
  },
  deleteButtonPressed: {
    opacity: 0.75,
  },
});

