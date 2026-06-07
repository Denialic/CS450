import { StyleSheet, Text, View, Image, FlatList } from 'react-native';
import skills from './skills.json';
import Card from './components/Card';
import HorizontalLine from './components/HorizontalLine';
import SkillTag from './components/SkillTag';

export default function App() {
  return (
    <View style={styles.screen}>
      <Card>
        <Image
          source={{
            uri: 'https://images.pexels.com/photos/7063759/pexels-photo-7063759.jpeg',
          }}
          style={styles.avatar}
        />
        <View style={styles.content}>
          <Text style={styles.name}>Christopher Thistlewood</Text>
          <Text style={styles.bio}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis in
            urna a mi mattis fermentum at non nisi. Donec ut vestibulum sem,
            ultricies pretium tortor. Vestibulum sed et.
          </Text>

          <HorizontalLine style={styles.horizontalLine} />

          <FlatList
            data={skills}
            keyExtractor={(item) => item.skill}
            renderItem={SkillTag}
            contentContainerStyle={styles.skillsContainer}
            columnWrapperStyle={styles.skillsRow}
            numColumns={2}
          />
        </View>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  avatar: {
    width: '100%',
    height: 220,
    resizeMode: 'cover',
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
    color: '#111827',
  },
  bio: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4b5563',
    marginBottom: 16,
  },
  skillsContainer: {
    paddingVertical: 4,
  },
  skillsRow: {
    justifyContent: 'flex-start',
  },
});
