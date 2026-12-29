
import React, { useCallback, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  ArrowLeft,
  Clock,
  Trophy,
  CheckCircle,
  XCircle,
  History,
  BookOpen,
  Trash2,
  Target,
  TrendingUp,
} from 'lucide-react-native';

// ================================================
// TEST HISTORY TYPE
// ================================================

type TestRecord = {
  id: string;
  level: string;
  score: number;
  total: number;
  answered: number;
  date: string;
  reviewData?: string;
};

const HISTORY_KEY = '@grammar_test_history';

// ================================================
// TEST HISTORY SCREEN
// ================================================

export default function TestHistoryScreen() {

  const [history, setHistory] = useState<TestRecord[]>([]);
  const [loading, setLoading] = useState(true);

  // ==============================================
  // LOAD TEST HISTORY
  // ==============================================

  const loadHistory = async () => {
    try {
      const saved = await AsyncStorage.getItem(HISTORY_KEY);

      const records: TestRecord[] = saved
        ? JSON.parse(saved)
        : [];

      const sortedRecords = Array.isArray(records)
        ? [...records].sort(
            (a, b) =>
              new Date(b.date).getTime() -
              new Date(a.date).getTime()
          )
        : [];

      setHistory(sortedRecords);

    } catch (error) {
      console.error('Unable to load test history:', error);
      setHistory([]);

    } finally {
      setLoading(false);
    }
  };

  // Reload whenever this screen becomes active

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      loadHistory();
    }, [])
  );

  // ==============================================
  // CALCULATE TEST STATISTICS
  // ==============================================

  const getPercentage = (item: TestRecord) => {
    return item.total > 0
      ? Math.round((item.score / item.total) * 100)
      : 0;
  };

  const totalTests = history.length;

  const averageScore =
    totalTests > 0
      ? Math.round(
          history.reduce(
            (sum, item) => sum + getPercentage(item),
            0
          ) / totalTests
        )
      : 0;

  const bestScore =
    totalTests > 0
      ? Math.max(...history.map(getPercentage))
      : 0;

  const passedTests = history.filter(
    item => getPercentage(item) >= 70
  ).length;

  // ==============================================
  // SAFE BACK NAVIGATION
  // ==============================================

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/grammar/test-levels');
    }
  };

  // ==============================================
  // CLEAR HISTORY WITH CONFIRMATION
  // ==============================================

  const clearHistory = () => {

    Alert.alert(
      'Clear Test History',
      'Are you sure you want to delete all your previous test results? This action cannot be undone.',

      [
        {
          text: 'Cancel',
          style: 'cancel',
        },

        {
          text: 'Delete All',
          style: 'destructive',

          onPress: async () => {
            try {
              await AsyncStorage.removeItem(HISTORY_KEY);
              setHistory([]);

              Alert.alert(
                'History Cleared',
                'Your test history has been deleted.'
              );

            } catch (error) {
              console.error(
                'Unable to clear test history:',
                error
              );

              Alert.alert(
                'Error',
                'Unable to delete test history. Please try again.'
              );
            }
          },
        },
      ]
    );
  };

  // ==============================================
  // OPEN TEST RESULT
  // ==============================================

  const openResult = (item: TestRecord) => {
    router.push({
      pathname: '/quiz/result',
      params: {
        level: item.level,
        score: String(item.score),
        total: String(item.total),
        answered: String(item.answered),
        reviewData: item.reviewData || '',
      },
    });
  };

  // ==============================================
  // FORMAT DATE
  // ==============================================

  const formatDate = (date: string) => {
    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
      return 'Unknown date';
    }

    return parsed.toLocaleString();
  };

  // ==============================================
  // RENDER SCREEN
  // ==============================================

  return (
    <SafeAreaView style={styles.safeArea}>

      {/* HEADER */}

      <View style={styles.header}>

        <Pressable
          style={styles.backButton}
          onPress={handleBack}
        >
          <ArrowLeft size={23} color="#FFFFFF" />
        </Pressable>

        <Text style={styles.headerTitle}>
          Test History
        </Text>

        <View style={styles.headerRight}>
          <History size={21} color="#FFFFFF" />
        </View>

      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* INTRODUCTION */}

        <View style={styles.introCard}>

          <View style={styles.introIcon}>
            <History size={27} color="#C9423B" />
          </View>

          <View style={styles.introTextContainer}>

            <Text style={styles.introTitle}>
              Your Learning Progress
            </Text>

            <Text style={styles.introSubtitle}>
              Track your grammar performance and review your previous tests.
            </Text>

          </View>

        </View>

        {/* PERFORMANCE SUMMARY */}

        {!loading && history.length > 0 && (
          <>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Performance Overview
              </Text>
            </View>

            <View style={styles.statsGrid}>

              {/* TOTAL TESTS */}

              <View style={styles.statCard}>

                <View style={styles.statIconBlue}>
                  <BookOpen size={21} color="#3975D7" />
                </View>

                <Text style={styles.statValue}>
                  {totalTests}
                </Text>

                <Text style={styles.statLabel}>
                  Total Tests
                </Text>

              </View>

              {/* AVERAGE SCORE */}

              <View style={styles.statCard}>

                <View style={styles.statIconOrange}>
                  <TrendingUp size={21} color="#D97706" />
                </View>

                <Text style={styles.statValue}>
                  {averageScore}%
                </Text>

                <Text style={styles.statLabel}>
                  Average Score
                </Text>

              </View>

              {/* BEST SCORE */}

              <View style={styles.statCard}>

                <View style={styles.statIconPurple}>
                  <Trophy size={21} color="#7952C7" />
                </View>

                <Text style={styles.statValue}>
                  {bestScore}%
                </Text>

                <Text style={styles.statLabel}>
                  Best Score
                </Text>

              </View>

              {/* PASSED TESTS */}

              <View style={styles.statCard}>

                <View style={styles.statIconGreen}>
                  <Target size={21} color="#168653" />
                </View>

                <Text style={styles.statValue}>
                  {passedTests}
                </Text>

                <Text style={styles.statLabel}>
                  Passed Tests
                </Text>

              </View>

            </View>

            {/* PASS RATE */}

            <View style={styles.passRateCard}>

              <View style={styles.passRateTop}>

                <Text style={styles.passRateTitle}>
                  Test Success Rate
                </Text>

                <Text style={styles.passRateValue}>
                  {Math.round((passedTests / totalTests) * 100)}%
                </Text>

              </View>

              <View style={styles.progressBackground}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${Math.round(
                        (passedTests / totalTests) * 100
                      )}%`,
                    },
                  ]}
                />
              </View>

              <Text style={styles.passRateDescription}>
                {passedTests} out of {totalTests} tests passed
              </Text>

            </View>

          </>
        )}

        {/* PREVIOUS TESTS HEADER */}

        <View style={styles.sectionHeader}>

          <Text style={styles.sectionTitle}>
            Previous Tests
          </Text>

          <Text style={styles.countText}>
            {history.length} {history.length === 1 ? 'test' : 'tests'}
          </Text>

        </View>

        {/* LOADING */}

        {loading ? (

          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#C9423B" />

            <Text style={styles.loadingText}>
              Loading history...
            </Text>
          </View>

        ) : history.length === 0 ? (

          /* EMPTY HISTORY */

          <View style={styles.emptyCard}>

            <View style={styles.emptyIcon}>
              <BookOpen size={35} color="#C9423B" />
            </View>

            <Text style={styles.emptyTitle}>
              No Test History Yet
            </Text>

            <Text style={styles.emptyDescription}>
              Complete your first grammar test. Your results and performance statistics will appear here automatically.
            </Text>

            <Pressable
              style={styles.startButton}
              onPress={() => router.push('/grammar/test-levels')}
            >
              <Text style={styles.startButtonText}>
                Start a Test
              </Text>
            </Pressable>

          </View>

        ) : (

          /* HISTORY RECORDS */

          history.map((item, index) => {

            const percentage = getPercentage(item);
            const passed = percentage >= 70;

            return (

              <Pressable
                key={item.id || `${item.date}-${index}`}
                style={({ pressed }) => [
                  styles.historyCard,
                  pressed && styles.cardPressed,
                ]}
                onPress={() => openResult(item)}
              >

                {/* CARD HEADER */}

                <View style={styles.cardTop}>

                  <View style={styles.levelContainer}>

                    <View style={styles.levelIcon}>
                      <BookOpen size={19} color="#C9423B" />
                    </View>

                    <View style={styles.levelInformation}>

                      <Text style={styles.levelTitle}>
                        {item.level.charAt(0).toUpperCase() +
                          item.level.slice(1)} Test
                      </Text>

                      <View style={styles.dateRow}>
                        <Clock size={12} color="#9298A2" />

                        <Text style={styles.dateText}>
                          {formatDate(item.date)}
                        </Text>
                      </View>

                    </View>

                  </View>

                  {/* PASS / FAIL */}

                  <View
                    style={[
                      styles.statusBadge,
                      passed
                        ? styles.passedBadge
                        : styles.failedBadge,
                    ]}
                  >

                    {passed ? (
                      <CheckCircle size={13} color="#24945B" />
                    ) : (
                      <XCircle size={13} color="#D94B45" />
                    )}

                    <Text
                      style={[
                        styles.statusText,
                        passed
                          ? styles.passedText
                          : styles.failedText,
                      ]}
                    >
                      {passed ? 'Passed' : 'Failed'}
                    </Text>

                  </View>

                </View>

                {/* SCORE */}

                <View style={styles.scoreSection}>

                  <View>

                    <Text style={styles.scoreLabel}>
                      Your Score
                    </Text>

                    <Text style={styles.scoreValue}>
                      {item.score}
                      <Text style={styles.totalText}>
                        {' '}/ {item.total}
                      </Text>
                    </Text>

                  </View>

                  <Text
                    style={[
                      styles.percentage,
                      {
                        color: passed ? '#24945B' : '#D94B45',
                      },
                    ]}
                  >
                    {percentage}%
                  </Text>

                </View>

                {/* PROGRESS BAR */}

                <View style={styles.progressBackground}>

                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${Math.min(100, percentage)}%`,
                        backgroundColor: passed
                          ? '#24945B'
                          : '#D94B45',
                      },
                    ]}
                  />

                </View>

                {/* CARD FOOTER */}

                <View style={styles.cardBottom}>

                  <Text style={styles.answeredText}>
                    {item.answered} of {item.total} questions answered
                  </Text>

                  <Text style={styles.viewText}>
                    View Result →
                  </Text>

                </View>

              </Pressable>

            );
          })

        )}

        {/* CLEAR HISTORY */}

        {history.length > 0 && !loading && (

          <Pressable
            style={({ pressed }) => [
              styles.clearButton,
              pressed && styles.clearButtonPressed,
            ]}
            onPress={clearHistory}
          >

            <Trash2 size={17} color="#D94B45" />

            <Text style={styles.clearButtonText}>
              Clear Test History
            </Text>

          </Pressable>

        )}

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
    backgroundColor: '#F5F6F8',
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
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },

  headerRight: {
    width: 40,
    alignItems: 'flex-end',
  },

  // Main content

  content: {
    width: '100%',
    maxWidth: 750,
    alignSelf: 'center',
    padding: 16,
    paddingBottom: 35,
  },

  // Introduction

  introCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    borderWidth: 1,
    borderColor: '#ECEDEF',
    marginBottom: 23,
  },

  introIcon: {
    width: 53,
    height: 53,
    borderRadius: 16,
    backgroundColor: '#FFF0EF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  introTextContainer: {
    flex: 1,
  },

  introTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#252830',
  },

  introSubtitle: {
    fontSize: 12,
    color: '#777D87',
    marginTop: 5,
    lineHeight: 18,
  },

  // Section heading

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
    marginTop: 3,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#252830',
  },

  countText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#777D87',
  },

  // Performance statistics

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 11,
    marginBottom: 15,
  },

  statCard: {
    width: '48%',
    flexGrow: 1,
    flexBasis: '43%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: '#ECEDEF',
  },

  statIconBlue: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: '#EAF1FE',
    justifyContent: 'center',
    alignItems: 'center',
  },

  statIconOrange: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: '#FFF2DF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  statIconPurple: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: '#F0EAFE',
    justifyContent: 'center',
    alignItems: 'center',
  },

  statIconGreen: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: '#E5F7ED',
    justifyContent: 'center',
    alignItems: 'center',
  },

  statValue: {
    fontSize: 25,
    fontWeight: '900',
    color: '#252830',
    marginTop: 13,
  },

  statLabel: {
    fontSize: 12,
    color: '#858B95',
    fontWeight: '600',
    marginTop: 4,
  },

  // Success rate

  passRateCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#ECEDEF',
  },

  passRateTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  passRateTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#252830',
  },

  passRateValue: {
    fontSize: 20,
    fontWeight: '900',
    color: '#168653',
  },

  passRateDescription: {
    fontSize: 11,
    color: '#858B95',
    marginTop: 9,
  },

  // Loading

  loadingContainer: {
    alignItems: 'center',
    padding: 40,
  },

  loadingText: {
    marginTop: 12,
    fontSize: 13,
    color: '#777D87',
  },

  // Empty state

  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ECEDEF',
  },

  emptyIcon: {
    width: 70,
    height: 70,
    borderRadius: 22,
    backgroundColor: '#FFF0EF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#252830',
    marginTop: 16,
  },

  emptyDescription: {
    fontSize: 13,
    color: '#777D87',
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 8,
  },

  startButton: {
    backgroundColor: '#C9423B',
    paddingHorizontal: 25,
    paddingVertical: 13,
    borderRadius: 11,
    marginTop: 20,
  },

  startButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },

  // History cards

  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ECEDEF',
    marginBottom: 13,
  },

  cardPressed: {
    opacity: 0.85,
  },

  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  levelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },

  levelInformation: {
    flex: 1,
  },

  levelIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FFF0EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  levelTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#252830',
  },

  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 5,
  },

  dateText: {
    fontSize: 11,
    color: '#9298A2',
  },

  // Status badges

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },

  passedBadge: {
    backgroundColor: '#E9F7EF',
  },

  failedBadge: {
    backgroundColor: '#FDEDEC',
  },

  statusText: {
    fontSize: 11,
    fontWeight: '800',
  },

  passedText: {
    color: '#24945B',
  },

  failedText: {
    color: '#D94B45',
  },

  // Scores

  scoreSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 19,
    marginBottom: 10,
  },

  scoreLabel: {
    fontSize: 11,
    color: '#858B95',
  },

  scoreValue: {
    fontSize: 23,
    fontWeight: '900',
    color: '#252830',
    marginTop: 3,
  },

  totalText: {
    fontSize: 14,
    color: '#858B95',
    fontWeight: '600',
  },

  percentage: {
    fontSize: 23,
    fontWeight: '900',
  },

  // Progress bars

  progressBackground: {
    height: 7,
    backgroundColor: '#ECEEF1',
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#168653',
    borderRadius: 10,
  },

  // Card footer

  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 13,
  },

  answeredText: {
    fontSize: 11,
    color: '#858B95',
  },

  viewText: {
    fontSize: 12,
    color: '#C9423B',
    fontWeight: '800',
  },

  // Clear history

  clearButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    padding: 15,
    marginTop: 8,
  },

  clearButtonPressed: {
    opacity: 0.6,
  },

  clearButtonText: {
    color: '#D94B45',
    fontSize: 13,
    fontWeight: '700',
  },

});
