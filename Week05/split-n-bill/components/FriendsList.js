import { StyleSheet, View } from 'react-native';
import FriendItem from './FriendItem';

export default function FriendsList({ friends, selectedFriendId, onSelectFriend }) {
  return (
    <View style={styles.list}>
      {friends.map((friend) => (
        <FriendItem
          key={friend.id}
          friend={friend}
          selected={friend.id === selectedFriendId}
          onSelect={onSelectFriend}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    marginTop: 8,
  },
});
