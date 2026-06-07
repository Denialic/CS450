import { View, Text, StyleSheet } from 'react-native';
import { levelToEmoji } from '../utils/skills';

export default function SkillTag({ item }) {
  const emoji = levelToEmoji(item.level);

  return (
    <View style={[styles.skillTag, { backgroundColor: item.color }]}>
      <Text style={styles.skillText}>
        {item.skill} {emoji}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  skillTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    margin: 4,
  },
  skillText: {
    color: '#111827',
    fontWeight: '600',
    fontSize: 12,
    marginRight: 6,
  },
});

