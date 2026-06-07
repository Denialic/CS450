import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { CARD, ORANGE, TEXT_PRIMARY } from '../theme';
import { balanceColor, balanceLabel } from '../utils/balance';

export default function FriendItem({ friend, selected, onSelect }) {
  return (
    <View style={[styles.row, selected && styles.rowSelected]}>
      <Image source={{ uri: friend.image }} style={styles.avatar} />
      <View style={styles.middle}>
        <Text style={styles.name}>{friend.name}</Text>
        <Text style={[styles.balance, { color: balanceColor(friend.balance) }]}>
          {balanceLabel(friend.name, friend.balance)}
        </Text>
      </View>
      <Pressable style={styles.selectBtn} onPress={() => onSelect(friend.id)}>
        <Text style={styles.selectBtnText}>SELECT</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 4,
    borderRadius: 12,
  },
  rowSelected: {
    backgroundColor: CARD,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#eee',
  },
  middle: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: TEXT_PRIMARY,
  },
  balance: {
    fontSize: 14,
    marginTop: 4,
  },
  selectBtn: {
    backgroundColor: ORANGE,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
  },
  selectBtnText: {
    color: TEXT_PRIMARY,
    fontWeight: '800',
    fontSize: 12,
  },
});
