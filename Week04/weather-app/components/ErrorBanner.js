import { StyleSheet, Text, View } from 'react-native';

/** Simple inline error area — keeps App.js focused on layout flow. */
export function ErrorBanner({ message }) {
  if (!message) return null;
  return (
    <View style={styles.box}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    marginTop: 16,
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#fde8e8',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#f5c2c2',
  },
  text: {
    color: '#9b1c1c',
    fontSize: 15,
    textAlign: 'center',
  },
});
