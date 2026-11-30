import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardDismissMode="on-drag">
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text accessibilityRole="header" style={styles.appName}>
              CampusStore
            </Text>
            <Text style={styles.location}>North Campus</Text>
          </View>
          <Text style={styles.tagline}>For the hours between classes.</Text>
        </View>

        <View style={styles.searchArea}>
          <Text style={styles.searchLabel}>Search campus essentials</Text>
          <TextInput
            accessibilityLabel="Search campus essentials"
            autoCapitalize="none"
            placeholder="Try notebooks or snacks"
            placeholderTextColor="#5C6B61"
            style={styles.searchInput}
            underlineColorAndroid="transparent"
          />
        </View>

        <View style={styles.categorySection}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Shop by Category
          </Text>
          <Text style={styles.intro}>
            Find everyday essentials for lectures, study sessions, and breaks on campus.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F7F5EC',
  },
  content: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 560,
    padding: 20,
    paddingBottom: 32,
    gap: 24,
  },
  header: {
    backgroundColor: '#173E32',
    borderRadius: 24,
    padding: 20,
    paddingBottom: 28,
    gap: 24,
  },
  headerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  appName: {
    flexShrink: 1,
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
  },
  location: {
    flexShrink: 1,
    color: '#F5DB9A',
    fontSize: 14,
    fontWeight: '600',
  },
  tagline: {
    maxWidth: 360,
    color: '#FFF8E8',
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  searchArea: {
    gap: 8,
  },
  searchLabel: {
    color: '#173E32',
    fontSize: 15,
    fontWeight: '600',
  },
  searchInput: {
    minHeight: 52,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#7C8C81',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    color: '#1E3028',
    fontSize: 16,
  },
  categorySection: {
    borderTopWidth: 1,
    borderTopColor: '#D4DCD2',
    paddingTop: 20,
    gap: 8,
  },
  sectionTitle: {
    color: '#173E32',
    fontSize: 26,
    fontWeight: '700',
  },
  intro: {
    maxWidth: 420,
    color: '#485B51',
    fontSize: 16,
  },
});
