
import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';

import { router } from 'expo-router';

import {
  Search,
  X,
  ArrowRight,
  BookOpen,
  Lightbulb,
  AlertCircle,
  Mic,
  Languages,
  PenLine,
  GraduationCap,
} from 'lucide-react-native';

import AppHeader from '../../src/components/common/AppHeader';
import { safeGoBack } from '../../src/utils/navigation';

const topics = [
  {
    id: 'grammar-guides',
    title: 'Grammar Guides',
    description: 'Learn grammar rules with clear examples.',
    icon: BookOpen,
    color: '#E94F5D',
    background: '#FFF0F1',
  },
  {
    id: 'learning-tips',
    title: 'English Learning Tips',
    description: 'Improve your English every day.',
    icon: Lightbulb,
    color: '#E59A28',
    background: '#FFF6E8',
  },
  {
    id: 'common-mistakes',
    title: 'Common English Mistakes',
    description: 'Recognize and correct common mistakes.',
    icon: AlertCircle,
    color: '#D65B65',
    background: '#FFF0F0',
  },
  {
    id: 'pronunciation',
    title: 'Pronunciation Guide',
    description: 'Practice English sounds and speaking.',
    icon: Mic,
    color: '#279CBF',
    background: '#EAF8FC',
  },
  {
    id: 'vocabulary-expressions',
    title: 'Vocabulary and Expressions',
    description: 'Discover useful words and expressions.',
    icon: Languages,
    color: '#7957D5',
    background: '#F2EEFF',
  },
  {
    id: 'writing-skills',
    title: 'Writing Skills',
    description: 'Improve sentences, paragraphs, and essays.',
    icon: PenLine,
    color: '#269C75',
    background: '#EAF8F1',
  },
  {
    id: 'study-strategies',
    title: 'Study Strategies',
    description: 'Develop effective English study habits.',
    icon: GraduationCap,
    color: '#D16B9D',
    background: '#FCEEF5',
  },
];

export default function LearnMoreScreen() {
  const { width } = useWindowDimensions();
  const [search, setSearch] = useState('');

  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const horizontalPadding = 16;
  const gap = 12;

  const cardWidth =
    (width - horizontalPadding * 2 - gap * (columns - 1)) /
    columns;

  const filteredTopics = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return topics;

    return topics.filter((topic) =>
      `${topic.title} ${topic.description}`
        .toLowerCase()
        .includes(value)
    );
  }, [search]);

  function openTopic(topicId: string) {
    router.push(`/learn-more/${topicId}` as any);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <AppHeader
        title="Learn More"
      
        onBack={() => safeGoBack()}
      />

      <View style={styles.searchBox}>
        <Search size={19} color="#858B98" />

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search learning topics..."
          placeholderTextColor="#999EAA"
          style={styles.searchInput}
        />

        {search.length > 0 && (
          <Pressable onPress={() => setSearch('')}>
            <X size={19} color="#858B98" />
          </Pressable>
        )}
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {filteredTopics.map((topic) => {
            const TopicIcon = topic.icon;

            return (
              <Pressable
                key={topic.id}
                onPress={() => openTopic(topic.id)}
                style={({ pressed }) => [
                  styles.card,
                  {
                    width: cardWidth,
                    borderLeftColor: topic.color,
                  },
                  pressed && styles.cardPressed,
                ]}
              >
                <View
                  style={[
                    styles.iconContainer,
                    { backgroundColor: topic.background },
                  ]}
                >
                  <TopicIcon
                    size={28}
                    color={topic.color}
                    strokeWidth={2}
                  />
                </View>

                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>
                    {topic.title}
                  </Text>

                  <Text style={styles.cardDescription}>
                    {topic.description}
                  </Text>
                </View>

                <View
                  style={[
                    styles.arrowContainer,
                    { backgroundColor: topic.background },
                  ]}
                >
                  <ArrowRight
                    size={18}
                    color={topic.color}
                  />
                </View>
              </Pressable>
            );
          })}
        </View>

        {filteredTopics.length === 0 && (
          <View style={styles.empty}>
            <Search size={32} color="#A0A5B1" />
            <Text style={styles.emptyTitle}>
              No topics found
            </Text>
            <Text style={styles.emptyDescription}>
              Try another search.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F6F7FB',
  },
  searchBox: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 12,
    paddingHorizontal: 13,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E7E9EF',
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    color: '#252B3A',
  },
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 3,
    paddingBottom: 25,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    minHeight: 105,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E9EBF1',
    borderLeftWidth: 4,
    paddingHorizontal: 12,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  iconContainer: {
    width: 49,
    height: 49,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContent: {
    flex: 1,
    marginLeft: 12,
    marginRight: 5,
  },
  cardTitle: {
    color: '#252B3A',
    fontSize: 13,
    fontWeight: '800',
  },
  cardDescription: {
    color: '#7B8291',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 5,
  },
  arrowContainer: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },
  empty: {
    alignItems: 'center',
    padding: 35,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#252B3A',
    marginTop: 12,
  },
  emptyDescription: {
    fontSize: 12,
    color: '#858B98',
    marginTop: 5,
  },
});
