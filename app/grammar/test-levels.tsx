
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  Award,
  ChevronRight,
  ClipboardCheck,
  History,
} from 'lucide-react-native';

// ================================================
// TEST LEVEL DATA
// ================================================

const testLevels = [
  {
    id: 'beginner',
    title: 'Beginner Level',
    subtitle: 'Build your grammar foundation',
    description: 'Basic grammar and simple English sentences.',
    questions: '20 Questions',
    duration: '20 Minutes',
    color: '#168653',
    background: '#E5F7ED',
    icon: BookOpen,
  },
  {
    id: 'intermediate',
    title: 'Intermediate Level',
    subtitle: 'Improve your grammar skills',
    description: 'Tenses, sentence structure and grammar rules.',
    questions: '30 Questions',
    duration: '30 Minutes',
    color: '#D97706',
    background: '#FFF2DF',
    icon: GraduationCap,
  },
  {
    id: 'advanced',
    title: 'Advanced Level',
    subtitle: 'Challenge your knowledge',
    description: 'Complex grammar and advanced English usage.',
    questions: '40 Questions',
    duration: '40 Minutes',
    color: '#7952C7',
    background: '#F0EAFE',
    icon: Award,
  },
];

// ================================================
// TEST LEVEL SCREEN
// ================================================

export default function TestLevelsScreen() {

  // FIXED: Navigate directly to Grammar dashboard
  const handleBack = () => {
    router.replace('/grammar');
  };

  // Open selected test level
  const openTest = (level: string) => {
    router.push({
      pathname: '/quiz',
      params: { level },
    });
  };

  // Open previous test results
  const openHistory = () => {
    router.push('/quiz/history');
  };

  return (
    <SafeAreaView style={styles.safeArea}>

      {/* HEADER */}
      <View style={styles.header}>

        <Pressable
          onPress={handleBack}
          style={styles.backButton}
          hitSlop={12}
        >
          <ArrowLeft size={25} color="#FFFFFF" />
        </Pressable>

        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>
            Grammar Test
          </Text>

          <Text style={styles.headerSubtitle}>
            Choose your test level
          </Text>
        </View>

        <View style={styles.headerIcon}>
          <ClipboardCheck size={25} color="#FFFFFF" />
        </View>

      </View>

      {/* MAIN CONTENT */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* INTRODUCTION */}
        <View style={styles.intro}>
          <Text style={styles.introTitle}>
            Test Your English Grammar
          </Text>

          <Text style={styles.introDescription}>
            Select a level and challenge yourself with
            carefully organized grammar questions.
          </Text>
        </View>

        {/* TEST HISTORY BUTTON */}
        <Pressable
          onPress={openHistory}
          style={({ pressed }) => [
            styles.historyCard,
            pressed && styles.cardPressed,
          ]}
        >

          <View style={styles.historyIcon}>
            <History size={25} color="#C9423B" />
          </View>

          <View style={styles.historyContent}>
            <Text style={styles.historyTitle}>
              Test History
            </Text>

            <Text style={styles.historySubtitle}>
              View your previous test results and scores
            </Text>
          </View>

          <View style={styles.historyArrow}>
            <ChevronRight size={21} color="#C9423B" />
          </View>

        </Pressable>

        {/* LEVEL CARDS */}
        {testLevels.map((level) => {

          const LevelIcon = level.icon;

          return (
            <Pressable
              key={level.id}
              onPress={() => openTest(level.id)}
              style={({ pressed }) => [
                styles.levelCard,
                pressed && styles.cardPressed,
              ]}
            >

              {/* LEVEL ICON */}
              <View
                style={[
                  styles.levelIcon,
                  { backgroundColor: level.background },
                ]}
              >
                <LevelIcon
                  size={29}
                  color={level.color}
                />
              </View>

              {/* LEVEL INFORMATION */}
              <View style={styles.levelContent}>

                <Text style={styles.levelTitle}>
                  {level.title}
                </Text>

                <Text
                  style={[
                    styles.levelSubtitle,
                    { color: level.color },
                  ]}
                >
                  {level.subtitle}
                </Text>

                <Text style={styles.levelDescription}>
                  {level.description}
                </Text>

                {/* TEST INFORMATION */}
                <View style={styles.infoRow}>

                  <View style={styles.infoItem}>
                    <ClipboardCheck
                      size={14}
                      color="#64748B"
                    />

                    <Text style={styles.infoText}>
                      {level.questions}
                    </Text>
                  </View>

                  <View style={styles.infoItem}>
                    <Text style={styles.clockIcon}>
                      ◷
                    </Text>

                    <Text style={styles.infoText}>
                      {level.duration}
                    </Text>
                  </View>

                </View>

              </View>

              {/* NEXT ICON */}
              <View
                style={[
                  styles.arrowCircle,
                  { backgroundColor: level.background },
                ]}
              >
                <ChevronRight
                  size={21}
                  color={level.color}
                />
              </View>

            </Pressable>
          );
        })}

        {/* BOTTOM INFORMATION */}
        <View style={styles.infoCard}>
          <ClipboardCheck
            size={22}
            color="#C9423B"
          />

          <View style={styles.infoCardContent}>
            <Text style={styles.infoCardTitle}>
              Test Instructions
            </Text>

            <Text style={styles.infoCardText}>
              Read each question carefully, select your
              answer and complete the test to see your
              result.
            </Text>
          </View>
        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

// ================================================
// STYLES
// ================================================

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#F7F8FC',
  },

  // Header
  header: {
    minHeight: 75,
    backgroundColor: '#C9423B',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    elevation: 4,
  },

  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  headerText: {
    flex: 1,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  headerSubtitle: {
    fontSize: 12,
    color: '#FFFFFF',
    marginTop: 3,
    opacity: 0.9,
  },

  headerIcon: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Main content
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 40,
    maxWidth: 750,
    width: '100%',
    alignSelf: 'center',
  },

  intro: {
    marginBottom: 22,
  },

  introTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#172554',
  },

  introDescription: {
    fontSize: 14,
    lineHeight: 22,
    color: '#64748B',
    marginTop: 7,
  },

  // Test history card
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 15,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    borderWidth: 1,
    borderColor: '#F0DAD8',
    elevation: 2,
  },

  historyIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: '#FCEDEC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  historyContent: {
    flex: 1,
  },

  historyTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#172554',
  },

  historySubtitle: {
    fontSize: 12,
    lineHeight: 18,
    color: '#64748B',
    marginTop: 4,
  },

  historyArrow: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: '#FCEDEC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Level cards
  levelCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 16,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    borderWidth: 1,
    borderColor: '#E9EDF4',
    elevation: 1,
  },

  cardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },

  levelIcon: {
    width: 55,
    height: 55,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },

  levelContent: {
    flex: 1,
  },

  levelTitle: {
    fontSize: 17,
    fontWeight: '900',
    color: '#172554',
  },

  levelSubtitle: {
    fontSize: 12,
    fontWeight: '800',
    marginTop: 4,
  },

  levelDescription: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 18,
    marginTop: 7,
  },

  infoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    marginTop: 12,
  },

  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  infoText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748B',
  },

  clockIcon: {
    fontSize: 16,
    color: '#64748B',
  },

  arrowCircle: {
    width: 35,
    height: 35,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Instructions card
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderWidth: 1,
    borderColor: '#F0E5E4',
  },

  infoCardContent: {
    flex: 1,
  },

  infoCardTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#172554',
  },

  infoCardText: {
    fontSize: 12,
    lineHeight: 19,
    color: '#64748B',
    marginTop: 5,
  },

});
