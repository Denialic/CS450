import React, { useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { COLORS } from './constants/colors';
import ShoppingItemRow from './components/ShoppingItemRow';
import EntryForm from './components/EntryForm';
import AppTitle from './components/AppTitle';
import useShoppingList from './hooks/useShoppingList';

export default function App() {
  const { entryText, setEntryText, items, addItem, toggleDone, deleteItem } = useShoppingList();

  const renderItem = useCallback(
    ({ item }) => <ShoppingItemRow item={item} onToggleDone={toggleDone} onDelete={deleteItem} />,
    [deleteItem, toggleDone],
  );

  return (
    <View style={styles.safeArea}>
      <StatusBar style="auto" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior="padding"
        keyboardVerticalOffset={0}
      >
        <EntryForm value={entryText} onChangeText={setEntryText} onAdd={addItem} />
        <AppTitle />

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No items yet</Text>
            </View>
          }
        />
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
    // Prevent content from sitting under Android status bar.
    paddingTop: Platform.OS === 'android' ? 36 : 0,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.mutedText,
    fontSize: 14,
  },
});
