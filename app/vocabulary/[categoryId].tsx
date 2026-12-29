
import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import {
  ArrowLeft,
  Search,
  X,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Apple,
  Coffee,
  Carrot,
  Smile,
  Zap,
  Brain,
  Thermometer,
  Sun,
  Moon,
  Plane,
  Luggage,
  MapPin,
  Ticket,
  Globe,
  Heart,
  Star,
} from 'lucide-react-native';

import { safeGoBack } from '../../src/utils/navigation';

type WordItem = {
  word: string;
  phonetic: string;
  meaning: string;
  example: string;
  color: string;
  background: string;
  icon: any;
};

const dictionary: Record<string, {
  title: string;
  subtitle: string;
  words: WordItem[];
}> = {
  food: {
    title: 'Food Vocabulary',
    subtitle: 'Learn useful words about food and drinks',
    words: [
      {
        word: 'Apple',
        phonetic: '/ˈæp.əl/',
        meaning: 'A round fruit with red, green, or yellow skin.',
        example: 'I eat an apple every morning.',
        color: '#16A34A',
        background: '#DCFCE7',
        icon: Apple,
      },
      {
        word: 'Banana',
        phonetic: '/bəˈnæn.ə/',
        meaning: 'A long curved fruit with yellow skin.',
        example: 'She bought three bananas.',
        color: '#D97706',
        background: '#FEF3C7',
        icon: Star,
      },
      {
        word: 'Carrot',
        phonetic: '/ˈkær.ət/',
        meaning: 'A long orange vegetable that grows underground.',
        example: 'Carrots are good for your health.',
        color: '#EA580C',
        background: '#FFEDD5',
        icon: Carrot,
      },
      {
        word: 'Bread',
        phonetic: '/bred/',
        meaning: 'A food made from flour, water, and usually yeast.',
        example: 'I bought fresh bread for breakfast.',
        color: '#BE185D',
        background: '#FCE7F3',
        icon: Heart,
      },
      {
        word: 'Coffee',
        phonetic: '/ˈkɒf.i/',
        meaning: 'A hot or cold drink made from roasted coffee beans.',
        example: 'My father drinks coffee every morning.',
        color: '#92400E',
        background: '#FEF3C7',
        icon: Coffee,
      },
      {
        word: 'Vegetable',
        phonetic: '/ˈvedʒ.tə.bəl/',
        meaning: 'A plant or part of a plant eaten as food.',
        example: 'We should eat fresh vegetables.',
        color: '#15803D',
        background: '#DCFCE7',
        icon: Carrot,
      },
    ],
  },

  similarity: {
    title: 'Similar Words',
    subtitle: 'Learn words with similar meanings',
    words: [
      {
        word: 'Happy',
        phonetic: '/ˈhæp.i/',
        meaning: 'Feeling pleased or showing happiness.',
        example: 'She is happy today.',
        color: '#16A34A',
        background: '#DCFCE7',
        icon: Smile,
      },
      {
        word: 'Glad',
        phonetic: '/ɡlæd/',
        meaning: 'Feeling pleasure or happiness.',
        example: 'I am glad to see you.',
        color: '#DB2777',
        background: '#FCE7F3',
        icon: Heart,
      },
      {
        word: 'Fast',
        phonetic: '/fɑːst/',
        meaning: 'Moving or happening quickly.',
        example: 'He runs very fast.',
        color: '#2563EB',
        background: '#DBEAFE',
        icon: Zap,
      },
      {
        word: 'Quick',
        phonetic: '/kwɪk/',
        meaning: 'Doing something in a short time.',
        example: 'She gave me a quick answer.',
        color: '#9333EA',
        background: '#F3E8FF',
        icon: Star,
      },
      {
        word: 'Smart',
        phonetic: '/smɑːt/',
        meaning: 'Having intelligence or good understanding.',
        example: 'He is a smart student.',
        color: '#EA580C',
        background: '#FFEDD5',
        icon: Brain,
      },
      {
        word: 'Clever',
        phonetic: '/ˈklev.ər/',
        meaning: 'Quick to understand and learn things.',
        example: 'That was a clever idea.',
        color: '#0891B2',
        background: '#CFFAFE',
        icon: Brain,
      },
      {
        word: 'Big',
        phonetic: '/bɪɡ/',
        meaning: 'Large in size or amount.',
        example: 'They live in a big house.',
        color: '#DB2777',
        background: '#FCE7F3',
        icon: Globe,
      },
      {
        word: 'Large',
        phonetic: '/lɑːdʒ/',
        meaning: 'Greater than average in size.',
        example: 'We need a large table.',
        color: '#16A34A',
        background: '#DCFCE7',
        icon: Star,
      },
    ],
  },

  opposite: {
    title: 'Opposite Words',
    subtitle: 'Discover words with opposite meanings',
    words: [
      {
        word: 'Hot',
        phonetic: '/hɒt/',
        meaning: 'Having a high temperature.',
        example: 'The tea is very hot.',
        color: '#DC2626',
        background: '#FEE2E2',
        icon: Thermometer,
      },
      {
        word: 'Cold',
        phonetic: '/kəʊld/',
        meaning: 'Having a low temperature.',
        example: 'The water is cold.',
        color: '#2563EB',
        background: '#DBEAFE',
        icon: Star,
      },
      {
        word: 'Day',
        phonetic: '/deɪ/',
        meaning: 'The time when it is light outside.',
        example: 'I work during the day.',
        color: '#D97706',
        background: '#FEF3C7',
        icon: Sun,
      },
      {
        word: 'Night',
        phonetic: '/naɪt/',
        meaning: 'The dark part of the day.',
        example: 'I sleep at night.',
        color: '#7C3AED',
        background: '#EDE9FE',
        icon: Moon,
      },
      {
        word: 'Happy',
        phonetic: '/ˈhæp.i/',
        meaning: 'Feeling pleased or joyful.',
        example: 'The children are happy.',
        color: '#16A34A',
        background: '#DCFCE7',
        icon: Smile,
      },
      {
        word: 'Sad',
        phonetic: '/sæd/',
        meaning: 'Feeling unhappy or disappointed.',
        example: 'He feels sad today.',
        color: '#2563EB',
        background: '#DBEAFE',
        icon: Heart,
      },
      {
        word: 'Big',
        phonetic: '/bɪɡ/',
        meaning: 'Large in size.',
        example: 'This is a big building.',
        color: '#DB2777',
        background: '#FCE7F3',
        icon: Globe,
      },
      {
        word: 'Small',
        phonetic: '/smɔːl/',
        meaning: 'Little in size or amount.',
        example: 'I have a small bag.',
        color: '#0891B2',
        background: '#CFFAFE',
        icon: Star,
      },
    ],
  },

  travel: {
    title: 'Travel Vocabulary',
    subtitle: 'Learn useful words for travelling',
    words: [
      {
        word: 'Airport',
        phonetic: '/ˈeə.pɔːt/',
        meaning: 'A place where airplanes take off and land.',
        example: 'We arrived at the airport early.',
        color: '#2563EB',
        background: '#DBEAFE',
        icon: Plane,
      },
      {
        word: 'Luggage',
        phonetic: '/ˈlʌɡ.ɪdʒ/',
        meaning: 'Bags and suitcases used when travelling.',
        example: 'Please carry your luggage.',
        color: '#9333EA',
        background: '#F3E8FF',
        icon: Luggage,
      },
      {
        word: 'Destination',
        phonetic: '/ˌdes.tɪˈneɪ.ʃən/',
        meaning: 'The place someone is travelling to.',
        example: 'Addis Ababa is our destination.',
        color: '#16A34A',
        background: '#DCFCE7',
        icon: MapPin,
      },
      {
        word: 'Ticket',
        phonetic: '/ˈtɪk.ɪt/',
        meaning: 'A document that allows you to travel or enter a place.',
        example: 'I bought a plane ticket.',
        color: '#DB2777',
        background: '#FCE7F3',
        icon: Ticket,
      },
      {
        word: 'Journey',
        phonetic: '/ˈdʒɜː.ni/',
        meaning: 'An act of travelling from one place to another.',
        example: 'Our journey was exciting.',
        color: '#EA580C',
        background: '#FFEDD5',
        icon: Plane,
      },
      {
        word: 'Hotel',
        phonetic: '/həʊˈtel/',
        meaning: 'A place where travellers pay to stay.',
        example: 'We stayed in a beautiful hotel.',
        color: '#0891B2',
        background: '#CFFAFE',
        icon: Star,
      },
    ],
  },
};

export default function VocabularyCategoryScreen() {
  const { categoryId } = useLocalSearchParams<{
    categoryId: string | string[];
  }>();

  const id = Array.isArray(categoryId) ? categoryId[0] : categoryId;
  const category = dictionary[id?.toLowerCase()] || dictionary.food;

  const [searchVisible, setSearchVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [expandedWord, setExpandedWord] = useState<string | null>(null);

  const filteredWords = useMemo(() => {
    const search = searchText.trim().toLowerCase();

    if (!search) return category.words;

    return category.words.filter(
      item =>
        item.word.toLowerCase().includes(search) ||
        item.meaning.toLowerCase().includes(search)
    );
  }, [searchText, category]);

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable
          onPress={() => safeGoBack()}
          style={styles.headerButton}
        >
          <ArrowLeft size={23} color="#FFFFFF" />
        </Pressable>

        <View style={styles.headerTitleArea}>
          <Text style={styles.headerTitle}>{category.title}</Text>
          <Text style={styles.headerSubtitle}>Dictionary & Vocabulary</Text>
        </View>

        <Pressable
          style={styles.headerButton}
          onPress={() => {
            setSearchVisible(!searchVisible);
            setSearchText('');
          }}
        >
          {searchVisible ? (
            <X size={23} color="#FFFFFF" />
          ) : (
            <Search size={23} color="#FFFFFF" />
          )}
        </Pressable>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* INTRODUCTION */}
        <View style={styles.introCard}>
          <View style={styles.introIcon}>
            <BookOpen size={28} color="#FFFFFF" />
          </View>

          <View style={styles.introTextArea}>
            <Text style={styles.introTitle}>Explore New Words</Text>
            <Text style={styles.introSubtitle}>
              {category.subtitle}
            </Text>
          </View>
        </View>

        {/* SEARCH */}
        {searchVisible && (
          <View style={styles.searchContainer}>
            <Search size={20} color="#9CA3AF" />
            <TextInput
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Search dictionary..."
              placeholderTextColor="#9CA3AF"
              style={styles.searchInput}
              autoFocus
            />
            {searchText.length > 0 && (
              <Pressable onPress={() => setSearchText('')}>
                <X size={19} color="#64748B" />
              </Pressable>
            )}
          </View>
        )}

        {/* WORD COUNT */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Dictionary Words</Text>
            <Text style={styles.sectionSubtitle}>
              Tap a word to discover its meaning
            </Text>
          </View>

          <View style={styles.countBadge}>
            <Text style={styles.countText}>
              {filteredWords.length} Words
            </Text>
          </View>
        </View>

        {/* DICTIONARY LIST */}
        {filteredWords.length > 0 ? (
          filteredWords.map((item, index) => {
            const Icon = item.icon;
            const isExpanded = expandedWord === item.word;

            return (
              <Pressable
                key={`${item.word}-${index}`}
                style={[
                  styles.wordCard,
                  isExpanded && styles.expandedCard,
                ]}
                onPress={() =>
                  setExpandedWord(isExpanded ? null : item.word)
                }
              >
                <View style={styles.wordTopRow}>
                  <View
                    style={[
                      styles.wordIconBox,
                      { backgroundColor: item.background },
                    ]}
                  >
                    <Icon size={25} color={item.color} />
                  </View>

                  <View style={styles.wordInfo}>
                    <Text
                      style={[
                        styles.wordText,
                        {
                          color: item.color,
                          textDecorationLine: 'underline',
                        },
                      ]}
                    >
                      {item.word}
                    </Text>

                    <Text style={styles.phonetic}>
                      {item.phonetic}
                    </Text>
                  </View>

                  <View style={styles.expandIcon}>
                    {isExpanded ? (
                      <ChevronUp size={22} color={item.color} />
                    ) : (
                      <ChevronDown size={22} color="#94A3B8" />
                    )}
                  </View>
                </View>

                {isExpanded && (
                  <View style={styles.details}>
                    <View style={styles.detailDivider} />

                    <Text style={styles.detailLabel}>MEANING</Text>
                    <Text style={styles.meaningText}>
                      {item.meaning}
                    </Text>

                    <View style={styles.exampleBox}>
                      <Text style={styles.exampleLabel}>
                        EXAMPLE SENTENCE
                      </Text>
                      <Text style={styles.exampleText}>
                        "{item.example}"
                      </Text>
                    </View>
                  </View>
                )}
              </Pressable>
            );
          })
        ) : (
          <View style={styles.emptyContainer}>
            <Search size={35} color="#CBD5E1" />
            <Text style={styles.emptyTitle}>No words found</Text>
            <Text style={styles.emptySubtitle}>
              Try searching with another word.
            </Text>
          </View>
        )}

        <View style={styles.footer}>
          <BookOpen size={17} color="#94A3B8" />
          <Text style={styles.footerText}>
            Learn a new word every day!
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F6FB',
  },

  header: {
    height: 72,
    backgroundColor: '#DC2626',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },

  headerButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
  },

  headerTitleArea: {
    flex: 1,
    marginLeft: 12,
  },

  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  headerSubtitle: {
    fontSize: 11,
    color: '#FEE2E2',
    marginTop: 3,
  },

  scrollView: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 17,
    paddingTop: 20,
    paddingBottom: 35,
    maxWidth: 750,
    width: '100%',
    alignSelf: 'center',
  },

  introCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 23,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    elevation: 2,
    shadowColor: '#64748B',
    shadowOpacity: 0.07,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 3 },
  },

  introIcon: {
    width: 54,
    height: 54,
    borderRadius: 17,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
  },

  introTextArea: {
    flex: 1,
    marginLeft: 14,
  },

  introTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#172033',
  },

  introSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 5,
    lineHeight: 18,
  },

  searchContainer: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 22,
    gap: 10,
  },

  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: 14,
    color: '#1E293B',
    padding: 0,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#172033',
  },

  sectionSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 5,
  },

  countBadge: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },

  countText: {
    color: '#DC2626',
    fontSize: 11,
    fontWeight: '800',
  },

  wordCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EEF2F7',
    elevation: 2,
    shadowColor: '#64748B',
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  expandedCard: {
    borderColor: '#CBD5E1',
  },

  wordTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  wordIconBox: {
    width: 53,
    height: 53,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  wordInfo: {
    flex: 1,
    marginLeft: 14,
  },

  wordText: {
    fontSize: 21,
    fontWeight: '900',
    letterSpacing: 0.3,
  },

  phonetic: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 5,
  },

  expandIcon: {
    width: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  details: {
    marginTop: 13,
  },

  detailDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginBottom: 14,
  },

  detailLabel: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 7,
  },

  meaningText: {
    color: '#334155',
    fontSize: 14,
    lineHeight: 22,
  },

  exampleBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 13,
    padding: 13,
    marginTop: 14,
    borderLeftWidth: 3,
    borderLeftColor: '#DC2626',
  },

  exampleLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#DC2626',
    letterSpacing: 0.7,
    marginBottom: 7,
  },

  exampleText: {
    color: '#334155',
    fontSize: 13,
    fontStyle: 'italic',
    lineHeight: 21,
  },

  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 55,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#334155',
    marginTop: 13,
  },

  emptySubtitle: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 6,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
    gap: 8,
  },

  footerText: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
  },
});
