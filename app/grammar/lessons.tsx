
import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

// Import our safe navigation function.
// It goes back if a previous screen exists.
// Otherwise, it redirects the user to the Home screen.
import { safeGoBack } from '../../src/utils/navigation';

// Grammar topics displayed on the Lessons screen.
// Each topic has a unique ID, a display name, and a color.
const topics = [
  { id: 'parts-of-speech', name: 'Parts of Speech', color: '#A6C832' },
  { id: 'phrases', name: 'Phrases', color: '#C5B52C' },
  { id: 'clauses', name: 'Clauses', color: '#E2A52D' },
  { id: 'singular-plural', name: 'Singular-Plural', color: '#7895B5' },
];

// Main Lessons screen component.
export default function LessonsScreen() {
  return (
    <SafeAreaView style={styles.container}>

      {/* Header section: Back button and screen title */}
      <View style={styles.header}>

        {/* Safe back button: prevents the GO_BACK warning */}
        <Pressable onPress={safeGoBack} style={styles.back}>
          <ArrowLeft color="#FFFFFF" size={24} />
        </Pressable>

        <Text style={styles.headerTitle}>Lessons</Text>
      </View>

      {/* ScrollView allows users to scroll through all topics */}
      <ScrollView contentContainerStyle={styles.list}>

        {/* Display each grammar topic from the topics array */}
        {topics.map((topic, index) => (
          <Pressable
            key={topic.id}
            style={styles.row}

            // When a topic is pressed, open its details screen.
            // Pass the topic ID so the next screen knows which topic was selected.
            onPress={() =>
              router.push({
                pathname: '/lessons/[topicId]',
                params: { topicId: topic.id },
              })
            }
          >
            {/* Number box with the topic's assigned color */}
            <View style={[styles.number, { backgroundColor: topic.color }]}>
              <Text style={styles.numberText}>{index + 1}</Text>
            </View>

            {/* Topic name */}
            <Text style={styles.topicName}>{topic.name}</Text>
          </Pressable>
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

// Styles for the Lessons screen.
const styles = StyleSheet.create({

  // Main screen background
  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
  },

  // Red header at the top
  header: {
    height: 58,
    backgroundColor: 'hsla(269, 89%, 35%, 0.27)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },

  // Back button area
  back: {
    width: 42,
  },

  // Header title
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },

  // Space around the topic list
  list: {
    padding: 10,
  },

  // Individual topic row
  row: {
    minHeight: 68,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderColor: '#E4E4E4',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },

  // Colored number box
  number: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    borderRadius: 4,
  },

  // Number text inside the colored box
  numberText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Grammar topic name
  topicName: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '600',
  },
});
