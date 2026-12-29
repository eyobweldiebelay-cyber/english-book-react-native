import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import {
  ArrowLeft,
  Search,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  X,
} from 'lucide-react-native';
import { safeGoBack } from '../../src/utils/navigation';

const RED = 'hsla(358, 89%, 37%, 0.69)';

const words = [
  {
    word: 'Achieve',
    pronunciation: '/əˈtʃiːv/',
    type: 'Verb',
    meaning: 'To successfully reach a goal.',
    example: 'She worked hard to achieve her dream.',
    category: 'Daily Life',
  },
  {
    word: 'Beautiful',
    pronunciation: '/ˈbjuːtɪfəl/',
    type: 'Adjective',
    meaning: 'Pleasant to look at.',
    example: 'The garden is very beautiful.',
    category: 'Daily Life',
  },
  {
    word: 'Confident',
    pronunciation: '/ˈkɒnfɪdənt/',
    type: 'Adjective',
    meaning: 'Feeling sure about yourself.',
    example: 'Be confident when speaking English.',
    category: 'Emotions',
  },
  {
    word: 'Develop',
    pronunciation: '/dɪˈveləp/',
    type: 'Verb',
    meaning: 'To grow or improve something.',
    example: 'Reading helps develop your vocabulary.',
    category: 'Education',
  },
  {
    word: 'Education',
    pronunciation: '/ˌedʒuˈkeɪʃən/',
    type: 'Noun',
    meaning: 'The process of learning and teaching.',
    example: 'Education creates opportunities.',
    category: 'Education',
  },
  {
    word: 'Journey',
    pronunciation: '/ˈdʒɜːni/',
    type: 'Noun',
    meaning: 'Travel from one place to another.',
    example: 'Our journey was exciting.',
    category: 'Travel',
  },
  {
    word: 'Knowledge',
    pronunciation: '/ˈnɒlɪdʒ/',
    type: 'Noun',
    meaning: 'Information and understanding gained through learning.',
    example: 'Knowledge is important for success.',
    category: 'Education',
  },
  {
    word: 'Opportunity',
    pronunciation: '/ˌɒpəˈtjuːnəti/',
    type: 'Noun',
    meaning: 'A chance to do something.',
    example: 'This job is a great opportunity.',
    category: 'Work',
  },
  {
    word: 'Responsible',
    pronunciation: '/rɪˈspɒnsəbəl/',
    type: 'Adjective',
    meaning: 'Having a duty to take care of something.',
    example: 'A good student is responsible.',
    category: 'Daily Life',
  },
  {
    word: 'Successful',
    pronunciation: '/səkˈsesfəl/',
    type: 'Adjective',
    meaning: 'Achieving the results you wanted.',
    example: 'Practice makes you successful.',
    category: 'Work',
  },
];

const categories = [
  'All',
  'Daily Life',
  'Education',
  'Travel',
  'Work',
  'Emotions',
];

export default function DictionaryScreen() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedWord, setSelectedWord] = useState<
    (typeof words)[number] | null
  >(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  const filteredWords = useMemo(() => {
    return words.filter((item) => {
      const matchesSearch =
        item.word.toLowerCase().includes(search.toLowerCase()) ||
        item.meaning.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === 'All' || item.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  function toggleFavorite(word: string) {
    setFavorites((previous) =>
      previous.includes(word)
        ? previous.filter((item) => item !== word)
        : [...previous, word]
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Pressable
  style={styles.backButton}
  onPress={() => safeGoBack()}
>
  <ArrowLeft color="#FFFFFF" size={24} />
</Pressable>

        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Dictionary</Text>
          <Text style={styles.headerSubtitle}>
            Learn new English words
          </Text>
        </View>

        <View style={styles.headerIcon}>
          <BookOpen size={27} color="#FFFFFF" />
        </View>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* SEARCH */}
        <Text style={styles.sectionTitle}>Find a word</Text>

        <View style={styles.searchBox}>
          <Search size={22} color="#888888" />

          <TextInput
            style={styles.searchInput}
            placeholder="Search English words..."
            placeholderTextColor="#999999"
            value={search}
            onChangeText={setSearch}
            autoCapitalize="none"
          />

          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')}>
              <X size={20} color="#777777" />
            </Pressable>
          )}
        </View>

        {/* CATEGORIES */}
        <Text style={styles.sectionTitle}>Categories</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((item) => {
            const active = category === item;

            return (
              <Pressable
                key={item}
                style={[
                  styles.categoryButton,
                  active && styles.categoryActive,
                ]}
                onPress={() => {
                  setCategory(item);
                  setSelectedWord(null);
                }}
              >
                <Text
                  style={[
                    styles.categoryText,
                    active && styles.categoryTextActive,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* WORD DETAILS */}
        {selectedWord && (
          <View style={styles.detailCard}>
            <View style={styles.detailTop}>
              <Text style={styles.detailLabel}>WORD DETAILS</Text>

              <Pressable onPress={() => setSelectedWord(null)}>
                <X size={22} color="#777777" />
              </Pressable>
            </View>

            <Text style={styles.detailWord}>
              {selectedWord.word}
            </Text>

            <Text style={styles.pronunciation}>
              {selectedWord.pronunciation}
            </Text>

            <Text style={styles.wordType}>
              {selectedWord.type}
            </Text>

            <Text style={styles.detailHeading}>Meaning</Text>
            <Text style={styles.detailText}>
              {selectedWord.meaning}
            </Text>

            <Text style={styles.detailHeading}>Example</Text>
            <View style={styles.exampleBox}>
              <Text style={styles.exampleText}>
                “{selectedWord.example}”
              </Text>
            </View>

            <Pressable
              style={styles.favoriteButton}
              onPress={() => toggleFavorite(selectedWord.word)}
            >
              {favorites.includes(selectedWord.word) ? (
                <BookmarkCheck size={19} color="#FFFFFF" />
              ) : (
                <Bookmark size={19} color="#FFFFFF" />
              )}

              <Text style={styles.favoriteButtonText}>
                {favorites.includes(selectedWord.word)
                  ? 'Saved'
                  : 'Save Word'}
              </Text>
            </Pressable>
          </View>
        )}

        {/* WORD LIST */}
        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>Vocabulary List</Text>
          <Text style={styles.wordCount}>
            {filteredWords.length} words
          </Text>
        </View>

        {filteredWords.length > 0 ? (
          filteredWords.map((item, index) => (
            <Pressable
              key={item.word}
              style={[
                styles.wordCard,
                selectedWord?.word === item.word &&
                  styles.selectedCard,
              ]}
              onPress={() => setSelectedWord(item)}
            >
              <View style={styles.wordNumber}>
                <Text style={styles.numberText}>
                  {index + 1}
                </Text>
              </View>

              <View style={styles.wordInfo}>
                <Text style={styles.wordTitle}>
                  {item.word}
                </Text>

                <Text style={styles.wordMeaning} numberOfLines={2}>
                  {item.meaning}
                </Text>

                <Text style={styles.wordCategory}>
                  {item.category} · {item.type}
                </Text>
              </View>

              <Pressable
                style={styles.saveIcon}
                onPress={() => toggleFavorite(item.word)}
              >
                {favorites.includes(item.word) ? (
                  <BookmarkCheck size={22} color={RED} />
                ) : (
                  <Bookmark size={22} color="#888888" />
                )}
              </Pressable>
            </Pressable>
          ))
        ) : (
          <View style={styles.emptyBox}>
            <Search size={35} color="#AAAAAA" />
            <Text style={styles.emptyTitle}>No words found</Text>
            <Text style={styles.emptyText}>
              Try another word or category.
            </Text>
          </View>
        )}

        {/* FOOTER TIP */}
        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>Learning Tip</Text>
          <Text style={styles.tipText}>
            Learn a few new words every day and use them in your own
            sentences.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  header: {
    backgroundColor: RED,
    paddingHorizontal: 20,
    paddingVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerText: {
    flex: 1,
    marginLeft: 14,
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
  },

  headerSubtitle: {
    color: '#FFE6E4',
    fontSize: 14,
    marginTop: 3,
  },

  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  container: {
    flex: 1,
  },

  content: {
    padding: 18,
    paddingBottom: 35,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#252525',
    marginBottom: 12,
  },

  searchBox: {
    minHeight: 58,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },

  searchInput: {
    flex: 1,
    marginLeft: 11,
    fontSize: 16,
    color: '#222222',
    paddingVertical: 12,
  },

  categoryList: {
    paddingBottom: 24,
    gap: 9,
  },

  categoryButton: {
    paddingHorizontal: 17,
    paddingVertical: 11,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },

  categoryActive: {
    backgroundColor: RED,
    borderColor: RED,
  },

  categoryText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#555555',
  },

  categoryTextActive: {
    color: '#FFFFFF',
  },

  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 5,
  },

  wordCount: {
    color: '#777777',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
  },

  wordCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 11,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },

  selectedCard: {
    borderColor: RED,
    borderWidth: 1.5,
  },

  wordNumber: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#FFF0EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  numberText: {
    color: RED,
    fontSize: 15,
    fontWeight: '800',
  },

  wordInfo: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },

  wordTitle: {
    color: '#252525',
    fontSize: 18,
    fontWeight: '800',
  },

  wordMeaning: {
    color: '#666666',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },

  wordCategory: {
    color: RED,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 7,
  },

  saveIcon: {
    padding: 7,
  },

  detailCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },

  detailTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  detailLabel: {
    color: RED,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },

  detailWord: {
    fontSize: 29,
    fontWeight: '900',
    color: '#222222',
    marginTop: 15,
  },

  pronunciation: {
    fontSize: 15,
    color: '#777777',
    marginTop: 4,
  },

  wordType: {
    alignSelf: 'flex-start',
    color: RED,
    backgroundColor: '#FFF0EF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 12,
  },

  detailHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: '#252525',
    marginTop: 20,
    marginBottom: 7,
  },

  detailText: {
    fontSize: 16,
    color: '#555555',
    lineHeight: 25,
  },

  exampleBox: {
    backgroundColor: '#F5F6FA',
    borderRadius: 12,
    padding: 14,
  },

  exampleText: {
    fontSize: 16,
    color: '#444444',
    lineHeight: 25,
    fontStyle: 'italic',
  },

  favoriteButton: {
    backgroundColor: RED,
    borderRadius: 12,
    padding: 14,
    marginTop: 22,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
  },

  favoriteButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
  },

  emptyTitle: {
    color: '#333333',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 12,
  },

  emptyText: {
    color: '#777777',
    fontSize: 14,
    marginTop: 6,
  },

  tipCard: {
    backgroundColor: '#FFF0EF',
    borderRadius: 15,
    padding: 17,
    marginTop: 18,
  },

  tipTitle: {
    color: RED,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 7,
  },

  tipText: {
    color: '#555555',
    fontSize: 14,
    lineHeight: 22,
  },
});