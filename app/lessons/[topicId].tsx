
import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

// Parts of Speech lesson list.
const parts = [
  { id: 'introduction', name: 'Introduction', color: '#A6A6A6' },
  { id: 'noun', name: 'Noun', color: '#D8A52C' },
  { id: 'pronoun', name: 'Pronoun', color: '#718FAF' },
  { id: 'adjective', name: 'Adjective', color: '#91BA36' },
  { id: 'verb', name: 'Verb', color: '#D94C43' },
  { id: 'adverb', name: 'Adverb', color: '#8964C4' },
  { id: 'preposition', name: 'Preposition', color: '#28A69A' },
  { id: 'conjunction', name: 'Conjunction', color: '#E28C43' },
  { id: 'interjection', name: 'Interjection', color: '#5278D8' },
];

export default function TopicScreen() {
  // Get topic ID from the route.
  const params = useLocalSearchParams<{
    topicId?: string | string[];
  }>();

  const topicId = Array.isArray(params.topicId)
    ? params.topicId[0]
    : params.topicId;

  const normalizedTopicId = topicId?.trim().toLowerCase();

  const isPartsOfSpeech =
    normalizedTopicId === 'parts-of-speech';

  // Go back to Grammar Lessons.
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/grammar/lessons');
    }
  };

  // Open the selected lesson.
  const openLesson = (lessonId: string) => {
    router.push({
      pathname: '/lessons/detail/[lessonId]',
      params: {
        lessonId,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          style={styles.back}
          onPress={handleBack}
          hitSlop={10}
        >
          <ArrowLeft color="#FFFFFF" size={24} />
        </Pressable>

        <Text style={styles.headerTitle}>
          {isPartsOfSpeech
            ? 'Parts of Speech'
            : topicId ?? 'Lessons'}
        </Text>
      </View>

      {/* Lesson list */}
      <ScrollView contentContainerStyle={styles.list}>
        {isPartsOfSpeech ? (
          parts.map((part, index) => (
            <Pressable
              key={part.id}
              style={styles.row}
              onPress={() => openLesson(part.id)}
            >
              <View
                style={[
                  styles.number,
                  { backgroundColor: part.color },
                ]}
              >
                <Text style={styles.numberText}>
                  {index + 1}
                </Text>
              </View>

              <Text style={styles.partName}>
                {part.name}
              </Text>
            </Pressable>
          ))
        ) : (
          <Text style={styles.message}>
            Lessons for this topic will be added next.
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
  },

  header: {
    height: 58,
    backgroundColor: '#D94C43',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },

  back: {
    width: 42,
    justifyContent: 'center',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },

  list: {
    padding: 10,
  },

  row: {
    minHeight: 66,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderColor: '#E4E4E4',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },

  number: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    borderRadius: 4,
  },

  numberText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  partName: {
    color: '#333333',
    fontSize: 16,
    fontWeight: '600',
  },

  message: {
    padding: 20,
    fontSize: 15,
    color: '#777777',
  },
});
