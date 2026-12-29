
import React, { useCallback, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  ArrowLeft,
  History,
  Trophy,
  Target,
  Trash2,
  CalendarDays,
  ClipboardList,
} from 'lucide-react-native';

const HISTORY_KEY = '@grammar_practice_history';

type PracticeRecord = {
  id: string;
  category: string;
  score: number;
  total: number;
  percentage: number;
  date: string;
};

export default function PracticeHistoryScreen() {
  const [records, setRecords] = useState<PracticeRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = async () => {
    try {
      const saved = await AsyncStorage.getItem(HISTORY_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);
        setRecords(Array.isArray(parsed) ? parsed : []);
      } else {
        setRecords([]);
      }
    } catch (error) {
      console.error('Failed to load practice history:', error);
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  const totalSessions = records.length;

  const averageScore =
    totalSessions > 0
      ? Math.round(
          records.reduce((sum, item) => sum + item.percentage, 0) /
            totalSessions
        )
      : 0;

  const bestScore =
    totalSessions > 0
      ? Math.max(...records.map((item) => item.percentage))
      : 0;

  const clearHistory = () => {
    Alert.alert(
      'Clear Practice History',
      'Are you sure you want to delete all practice records?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem(HISTORY_KEY);
              setRecords([]);
            } catch (error) {
              Alert.alert('Error', 'Could not clear practice history.');
            }
          },
        },
      ]
    );
  };

  const handleBack = () => {
    router.replace('/grammar/practice');
  };

  const formatDate = (date: string) => {
    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
      return 'Date unavailable';
    }

    return parsed.toLocaleString();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          style={styles.backButton}
          hitSlop={12}
        >
          <ArrowLeft size={24} color="#FFFFFF" />
        </Pressable>

        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Practice History</Text>
          <Text style={styles.headerSubtitle}>
            Track your grammar progress
          </Text>
        </View>

        <History size={25} color="#FFFFFF" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* INTRODUCTION */}
        <View style={styles.intro}>
          <Text style={styles.introTitle}>
            Your Learning Progress
          </Text>
          <Text style={styles.introDescription}>
            Review your previous practice sessions and see how much you
            have improved.
          </Text>
        </View>

        {/* STATISTICS */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#FCEDEC' }]}>
              <ClipboardList size={23} color="#C9423B" />
            </View>
            <Text style={styles.statNumber}>{totalSessions}</Text>
            <Text style={styles.statLabel}>Total Sessions</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#EAF2FF' }]}>
              <Target size={23} color="#3478D4" />
            </View>
            <Text style={styles.statNumber}>{averageScore}%</Text>
            <Text style={styles.statLabel}>Average Score</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#FFF3DF' }]}>
              <Trophy size={23} color="#D97706" />
            </View>
            <Text style={styles.statNumber}>{bestScore}%</Text>
            <Text style={styles.statLabel}>Best Score</Text>
          </View>
        </View>

        {/* HISTORY HEADING */}
        <View style={styles.historyHeading}>
          <View>
            <Text style={styles.sectionTitle}>Recent Sessions</Text>
            <Text style={styles.sectionSubtitle}>
              {totalSessions} practice records
            </Text>
          </View>

          {totalSessions > 0 && (
            <Pressable onPress={clearHistory} style={styles.clearButton}>
              <Trash2 size={16} color="#D9433D" />
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {/* LOADING */}
        {loading ? (
          <ActivityIndicator
            size="large"
            color="#C9423B"
            style={styles.loader}
          />
        ) : totalSessions === 0 ? (
          /* EMPTY STATE */
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <History size={36} color="#C9423B" />
            </View>

            <Text style={styles.emptyTitle}>
              No Practice History Yet
            </Text>

            <Text style={styles.emptyDescription}>
              Complete a grammar practice session to see your results here.
            </Text>

            <Pressable
              onPress={handleBack}
              style={styles.practiceButton}
            >
              <Text style={styles.practiceButtonText}>
                Start Practicing
              </Text>
            </Pressable>
          </View>
        ) : (
          /* HISTORY LIST */
          records.map((record) => {
            const passed = record.percentage >= 70;

            return (
              <View key={record.id} style={styles.recordCard}>
                <View style={styles.recordTop}>
                  <View style={styles.recordTitleArea}>
                    <Text style={styles.recordCategory}>
                      {record.category}
                    </Text>

                    <View style={styles.dateRow}>
                      <CalendarDays size={13} color="#87909D" />
                      <Text style={styles.dateText}>
                        {formatDate(record.date)}
                      </Text>
                    </View>
                  </View>

                  <View
                    style={[
                      styles.scoreBadge,
                      {
                        backgroundColor: passed ? '#E5F7ED' : '#FFF0EF',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.scoreText,
                        { color: passed ? '#168653' : '#C9423B' },
                      ]}
                    >
                      {record.percentage}%
                    </Text>
                  </View>
                </View>

                <View style={styles.progressBackground}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${Math.max(
                          0,
                          Math.min(100, record.percentage)
                        )}%`,
                        backgroundColor: passed ? '#168653' : '#C9423B',
                      },
                    ]}
                  />
                </View>

                <Text style={styles.recordResult}>
                  {record.score} correct out of {record.total} questions
                </Text>
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FC',
  },

  header: {
    minHeight: 75,
    backgroundColor: '#C9423B',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 12,
  },

  backButton: {
    width: 42,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerText: {
    flex: 1,
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  headerSubtitle: {
    fontSize: 12,
    color: '#FFFFFF',
    marginTop: 3,
    opacity: 0.9,
  },

  content: {
    width: '100%',
    maxWidth: 750,
    alignSelf: 'center',
    padding: 20,
    paddingBottom: 40,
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

  statsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 28,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 5,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E9EDF4',
  },

  statIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  statNumber: {
    fontSize: 21,
    fontWeight: '900',
    color: '#172554',
  },

  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748B',
    marginTop: 5,
    textAlign: 'center',
  },

  historyHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#172554',
  },

  sectionSubtitle: {
    fontSize: 12,
    color: '#87909D',
    marginTop: 4,
  },

  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 9,
    paddingHorizontal: 12,
    backgroundColor: '#FCEDEC',
    borderRadius: 10,
  },

  clearText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#D9433D',
  },

  loader: {
    marginTop: 40,
  },

  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E9EDF4',
  },

  emptyIcon: {
    width: 75,
    height: 75,
    borderRadius: 24,
    backgroundColor: '#FCEDEC',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '900',
    color: '#172554',
    textAlign: 'center',
  },

  emptyDescription: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 8,
  },

  practiceButton: {
    backgroundColor: '#C9423B',
    paddingHorizontal: 24,
    paddingVertical: 13,
    borderRadius: 12,
    marginTop: 20,
  },

  practiceButtonText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  recordCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#E9EDF4',
  },

  recordTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  recordTitleArea: {
    flex: 1,
    paddingRight: 10,
  },

  recordCategory: {
    fontSize: 15,
    fontWeight: '900',
    color: '#172554',
  },

  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 6,
  },

  dateText: {
    fontSize: 11,
    color: '#87909D',
  },

  scoreBadge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },

  scoreText: {
    fontSize: 16,
    fontWeight: '900',
  },

  progressBackground: {
    height: 8,
    backgroundColor: '#EEF0F4',
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    borderRadius: 10,
  },

  recordResult: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 10,
    fontWeight: '600',
  },
});
