import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AddFriendForm from './components/AddFriendForm';
import FriendsList from './components/FriendsList';
import SplitBillForm from './components/SplitBillForm';
import { ORANGE, TEXT_PRIMARY } from './theme';
import { resolveImageUrl } from './utils/image';

const STORAGE_KEY = '@eat-n-split-friends';

const initialFriends = [
  {
    id: 118836,
    name: 'Clark',
    image: 'https://i.pravatar.cc/48?u=118836',
    balance: -7,
  },
  {
    id: 933372,
    name: 'Sarah',
    image: 'https://i.pravatar.cc/48?u=933372',
    balance: 20,
  },
  {
    id: 499476,
    name: 'Anthony',
    image: 'https://i.pravatar.cc/48?u=499476',
    balance: 0,
  },
];

export default function App() {
  const [friends, setFriends] = useState(initialFriends);
  const [ready, setReady] = useState(false);
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [selectedFriendId, setSelectedFriendId] = useState(null);

  const persist = useCallback(async (list) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      Alert.alert('Storage error', 'Could not save friends to this device.');
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (cancelled) return;
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setFriends(parsed);
          }
        }
      } catch {
        // keep initialFriends
      } finally {
        if (!cancelled) setReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  function handleSelectFriend(id) {
    if (selectedFriendId === id) {
      setSelectedFriendId(null);
      return;
    }
    setSelectedFriendId(id);
    setShowAddFriend(false);
  }

  function handleAddFriend(name, imageUrl) {
    const id = Date.now();
    const image = resolveImageUrl(imageUrl, id);
    const next = [...friends, { id, name, image, balance: 0 }];
    setFriends(next);
    persist(next);
    setShowAddFriend(false);
  }

  function handleSplitBill({ friendId, bill, myExpense, friendExpense, iPay }) {
    setFriends((prev) => {
      const next = prev.map((f) => {
        if (f.id !== friendId) return f;
        let newBalance = f.balance;
        if (iPay) {
          newBalance += friendExpense;
        } else {
          newBalance -= myExpense;
        }
        return { ...f, balance: newBalance };
      });
      persist(next);
      return next;
    });
    setSelectedFriendId(null);
  }

  const selectedFriend = friends.find((f) => f.id === selectedFriendId) ?? null;

  if (!ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={ORANGE} />
        <StatusBar style="dark" />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Split the Bill</Text>
          <Pressable
            style={styles.addHeaderBtn}
            onPress={() => {
              setShowAddFriend((v) => !v);
              setSelectedFriendId(null);
            }}
          >
            <Text style={styles.addHeaderBtnText}>ADD FRIEND</Text>
          </Pressable>
        </View>
        <View style={styles.headerRule} />

        <FriendsList
          friends={friends}
          selectedFriendId={selectedFriendId}
          onSelectFriend={handleSelectFriend}
        />

        {showAddFriend && (
          <AddFriendForm
            onAdd={handleAddFriend}
            onClose={() => setShowAddFriend(false)}
          />
        )}

        {selectedFriend && !showAddFriend && (
          <SplitBillForm
            key={selectedFriend.id}
            friend={selectedFriend}
            onSplitBill={handleSplitBill}
            onClose={() => setSelectedFriendId(null)}
          />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 52,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: TEXT_PRIMARY,
  },
  addHeaderBtn: {
    backgroundColor: ORANGE,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 999,
  },
  addHeaderBtnText: {
    color: TEXT_PRIMARY,
    fontWeight: '800',
    fontSize: 12,
  },
  headerRule: {
    height: 2,
    backgroundColor: ORANGE,
    marginTop: 14,
    marginBottom: 4,
    borderRadius: 1,
  },
});
