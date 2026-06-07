import { useEffect, useState } from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { ACCENT_GREEN, CARD, ORANGE, TEXT_PRIMARY } from '../theme';
import { validateSplitBill } from '../utils/splitBill';

export default function SplitBillForm({ friend, onSplitBill, onClose }) {
  const [bill, setBill] = useState('');
  const [myExpense, setMyExpense] = useState('');
  const [iPay, setIPay] = useState(true);

  useEffect(() => {
    setBill('');
    setMyExpense('');
    setIPay(true);
  }, [friend.id]);

  const billNum = parseFloat(bill);
  const myNum = parseFloat(myExpense);
  const friendExpense =
    !Number.isNaN(billNum) && !Number.isNaN(myNum) ? billNum - myNum : NaN;

  function handleSplit() {
    const err = validateSplitBill({
      bill,
      myExpense,
      billNum,
      myNum,
      friendExpense,
    });
    if (err) {
      Alert.alert(err.title, err.message);
      return;
    }
    onSplitBill({
      friendId: friend.id,
      bill: billNum,
      myExpense: myNum,
      friendExpense,
      iPay,
    });
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Split a bill with {friend.name}</Text>

      <View style={styles.row}>
        <Text style={styles.emoji}>💰</Text>
        <Text style={styles.label}>Bill value:</Text>
        <TextInput
          style={styles.input}
          placeholder="0"
          value={bill}
          onChangeText={setBill}
          keyboardType="decimal-pad"
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.emoji}>👫</Text>
        <Text style={styles.label}>Your expense:</Text>
        <TextInput
          style={styles.input}
          placeholder="0"
          value={myExpense}
          onChangeText={setMyExpense}
          keyboardType="decimal-pad"
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.emoji}>👫</Text>
        <Text style={styles.label}>{friend.name}&apos;s expense:</Text>
        <TextInput
          style={[styles.input, styles.inputDisabled]}
          editable={false}
          placeholder="0"
          value={Number.isNaN(friendExpense) ? '' : String(friendExpense)}
        />
      </View>

      <Text style={styles.subheading}>Who is paying the bill?</Text>
      <Pressable style={styles.radioRow} onPress={() => setIPay(true)}>
        <Text style={[styles.radioOuter, iPay && styles.radioOuterOn]}>
          {iPay ? <Text style={styles.radioInner}>●</Text> : null}
        </Text>
        <Text style={styles.radioLabel}>You</Text>
      </Pressable>
      <Pressable style={styles.radioRow} onPress={() => setIPay(false)}>
        <Text style={[styles.radioOuter, !iPay && styles.radioOuterOn]}>
          {!iPay ? <Text style={styles.radioInner}>●</Text> : null}
        </Text>
        <Text style={styles.radioLabel}>{friend.name}</Text>
      </Pressable>

      <View style={styles.divider} />

      <View style={styles.actions}>
        <Pressable style={styles.btn} onPress={handleSplit}>
          <Text style={styles.btnText}>SPLIT BILL</Text>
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
    width: 120,
    fontSize: 14,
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
  inputDisabled: {
    color: '#555',
    backgroundColor: '#f5f5f5',
  },
  subheading: {
    textAlign: 'center',
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 10,
    color: '#333',
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    paddingVertical: 4,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#888',
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterOn: {
    borderColor: ACCENT_GREEN,
  },
  radioInner: {
    color: ACCENT_GREEN,
    fontSize: 14,
    lineHeight: 18,
  },
  radioLabel: {
    fontSize: 16,
    color: TEXT_PRIMARY,
  },
  divider: {
    height: 2,
    backgroundColor: ORANGE,
    marginVertical: 14,
    borderRadius: 1,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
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
