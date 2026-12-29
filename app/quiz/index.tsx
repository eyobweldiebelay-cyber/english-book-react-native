
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';

import {
  ArrowLeft,
  BookOpen,
  Clock,
  ClipboardList,
  CheckCircle,
  Play,
} from 'lucide-react-native';

// ================================================
// TEST LEVEL INFORMATION
// ================================================

const levels = {
  beginner: {
    title: 'Beginner Test',
    description: 'Test your understanding of basic English grammar.',
    questions: 20,
    minutes: 20,
    color: '#168653',
    topics: ['Parts of Speech', 'Nouns and Pronouns', 'Verbs', 'Simple Tenses'],
  },

  intermediate: {
    title: 'Intermediate Test',
    description: 'Test your grammar knowledge and sentence construction.',
    questions: 30,
    minutes: 30,
    color: '#D97706',
    topics: ['Verb Tenses', 'Prepositions', 'Conjunctions', 'Sentence Structure'],
  },

  advanced: {
    title: 'Advanced Test',
    description: 'Challenge yourself with advanced English grammar.',
    questions: 40,
    minutes: 40,
    color: '#7952C7',
    topics: [
      'Conditional Sentences',
      'Passive Voice',
      'Reported Speech',
      'Advanced Sentence Structure',
    ],
  },
};

// ================================================
// QUIZ START SCREEN
// ================================================

export default function QuizStartScreen() {

  // Receive selected test level
  const params = useLocalSearchParams<{ level?: string }>();

  const levelKey =
    params.level === 'intermediate' || params.level === 'advanced'
      ? params.level
      : 'beginner';

  const level = levels[levelKey];

  // ==============================================
  // SAFE BACK NAVIGATION
  // ==============================================

  const handleBack = () => {

    // Return to the previous screen when available
    if (router.canGoBack()) {
      router.back();
    } else {

      // Fallback when the page is opened directly
      router.replace('/grammar/test-levels');
    }
  };

  // ==============================================
  // START SELECTED TEST
  // ==============================================

  const startTest = () => {
    router.push({
      pathname: '/quiz/[quizId]',
      params: {
        quizId: levelKey,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>

      {/* HEADER */}

      <View style={styles.header}>

        <Pressable
          style={styles.backButton}
          onPress={handleBack}
        >
          <ArrowLeft size={24} color="#FFFFFF" />
        </Pressable>

        <Text style={styles.headerTitle}>
          Grammar Test
        </Text>

        <View style={styles.headerRight}>
          <ClipboardList size={23} color="#FFFFFF" />
        </View>

      </View>

      {/* MAIN CONTENT */}

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* TEST INTRODUCTION */}

        <View style={styles.introSection}>

          <View
            style={[
              styles.levelIcon,
              { backgroundColor: `${level.color}15` },
            ]}
          >
            <BookOpen size={34} color={level.color} />
          </View>

          <Text style={styles.levelTitle}>
            {level.title}
          </Text>

          <Text style={styles.description}>
            {level.description}
          </Text>

        </View>

        {/* TEST INFORMATION */}

        <View style={styles.infoCard}>

          <View style={styles.infoItem}>

            <View style={styles.infoIcon}>
              <ClipboardList size={22} color="#C9423B" />
            </View>

            <Text style={styles.infoNumber}>
              {level.questions}
            </Text>

            <Text style={styles.infoLabel}>
              Questions
            </Text>

          </View>

          <View style={styles.verticalDivider} />

          <View style={styles.infoItem}>

            <View style={styles.infoIcon}>
              <Clock size={22} color="#C9423B" />
            </View>

            <Text style={styles.infoNumber}>
              {level.minutes}
            </Text>

            <Text style={styles.infoLabel}>
              Minutes
            </Text>

          </View>

        </View>

        {/* TOPICS COVERED */}

        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Topics Covered
          </Text>

          <View style={styles.topicsCard}>

            {level.topics.map((topic, index) => (
              <View key={index} style={styles.topicRow}>

                <CheckCircle
                  size={19}
                  color="#168653"
                />

                <Text style={styles.topicText}>
                  {topic}
                </Text>

              </View>
            ))}

          </View>

        </View>

        {/* TEST INSTRUCTIONS */}

        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Test Instructions
          </Text>

          <View style={styles.instructionsCard}>

            <Text style={styles.instructionText}>
              1. Read each question carefully.
            </Text>

            <Text style={styles.instructionText}>
              2. Select one correct answer.
            </Text>

            <Text style={styles.instructionText}>
              3. Complete the test within the time limit.
            </Text>

            <Text style={styles.instructionText}>
              4. Submit your answers to see your result.
            </Text>

            <Text style={styles.instructionText}>
              5. You can review your performance after finishing.
            </Text>

          </View>

        </View>

        {/* START TEST BUTTON */}

        <Pressable
          style={[
            styles.startButton,
            { backgroundColor: level.color },
          ]}
          onPress={startTest}
        >

          <Play
            size={21}
            color="#FFFFFF"
            fill="#FFFFFF"
          />

          <Text style={styles.startButtonText}>
            Start Test
          </Text>

        </Pressable>

        <Text style={styles.footerText}>
          Good luck! Do your best.
        </Text>

      </ScrollView>

    </SafeAreaView>
  );
}

// ================================================
// STYLES
// ================================================

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },

  // Header

  header: {
    height: 60,
    backgroundColor: '#C9423B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },

  backButton: {
    width: 42,
    height: 42,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },

  headerRight: {
    width: 42,
    alignItems: 'flex-end',
  },

  // Main content

  scrollContent: {
    width: '100%',
    maxWidth: 750,
    alignSelf: 'center',
    padding: 20,
    paddingBottom: 40,
  },

  // Introduction

  introSection: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 25,
  },

  levelIcon: {
    width: 76,
    height: 76,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  levelTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#20242C',
    textAlign: 'center',
  },

  description: {
    fontSize: 15,
    color: '#777E89',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 23,
  },

  // Test information

  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#ECEEF1',
  },

  infoItem: {
    flex: 1,
    alignItems: 'center',
  },

  infoIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#FFF0EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 9,
  },

  infoNumber: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#252A33',
  },

  infoLabel: {
    fontSize: 13,
    color: '#858B95',
    marginTop: 4,
  },

  verticalDivider: {
    width: 1,
    height: 75,
    backgroundColor: '#ECEEF1',
  },

  // Sections

  section: {
    marginBottom: 23,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#252A33',
    marginBottom: 12,
  },

  // Topics

  topicsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 17,
    borderWidth: 1,
    borderColor: '#ECEEF1',
  },

  topicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
    gap: 11,
  },

  topicText: {
    fontSize: 15,
    color: '#444B55',
    fontWeight: '500',
  },

  // Instructions

  instructionsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 17,
    borderWidth: 1,
    borderColor: '#ECEEF1',
    gap: 13,
  },

  instructionText: {
    fontSize: 14,
    color: '#555D68',
    lineHeight: 21,
  },

  // Start button

  startButton: {
    height: 55,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 5,
  },

  startButtonText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  footerText: {
    textAlign: 'center',
    color: '#858B95',
    fontSize: 13,
    marginTop: 17,
  },

});
