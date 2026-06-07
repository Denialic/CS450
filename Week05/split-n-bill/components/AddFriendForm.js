import { useState } from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { CARD, ORANGE, TEXT_PRIMARY } from '../theme';

export default function AddFriendForm({ onAdd, onClose }) {
  const [name, setName] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  function handleAdd() {
    const trimmed = name.trim();
    if (!trimmed) {
      Alert.alert('Missing name', 'Please enter a name for your friend.');
      return;
    }
    onAdd(trimmed, imageUrl.trim());
    setName('');
    setImageUrl('');
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Add new friend</Text>

      <View style={styles.row}>
        <Text style={styles.emoji}>👥</Text>
        <Text style={styles.label}>Name:</Text>
        <TextInput
          style={styles.input}
          placeholder="Friend name"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.emoji}>🖼️</Text>
        <Text style={styles.label}>Image:</Text>
        <TextInput
          style={styles.input}
          placeholder="Image URL (optional)"
          value={imageUrl}
          onChangeText={setImageUrl}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
        />
      </View>

      <View style={styles.actions}>
        <Pressable style={styles.btn} onPress={handleAdd}>
          <Text style={styles.btnText}>ADD FRIEND</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={onClose}>
          <Text style={styles.btnText}>CLOSE</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: CARD,
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
    color: TEXT_PRIMARY,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  emoji: {
    width: 28,
    fontSize: 18,
    textAlign: 'center',
  },
  label: {
    width: 56,
    fontSize: 15,
    color: '#333',
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0d8cc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 10,
    fontSize: 15,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 8,
  },
  btn: {
    flex: 1,
    backgroundColor: ORANGE,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 13,
  },
});
