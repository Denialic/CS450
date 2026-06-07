import { View, StyleSheet } from 'react-native';

export default function HorizontalLine({ style }) {
  return <View style={[styles.horizontalLine, style]} />;
}

const styles = StyleSheet.create({
  horizontalLine: {
    borderBottomColor: 'black',
    borderBottomWidth: StyleSheet.hairlineWidth,
    alignSelf: 'stretch',
    marginVertical: 10,
  },
});

