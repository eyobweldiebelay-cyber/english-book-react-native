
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
  Trophy,
  CheckCircle,
  XCircle,
  MinusCircle,
  RotateCcw,
  BookOpen,
  ClipboardCheck,
} from 'lucide-react-native';

export default function QuizResultScreen() {
  const params = useLocalSearchParams<{
    level?: string;
    score?: string;
    total?: string;
    answered?: string;
    reviewData?: string;
  }>();

  const level = params.level || 'beginner';
  const score = Number(params.score || 0);
  const total = Number(params.total || 0);
  const answered = Number(params.answered || 0);
  const reviewData = params.reviewData || '';

  const percentage =
    total > 0 ? Math.round((score / total) * 100) : 0;

  const incorrect = Math.max(0, answered - score);
  const unanswered = Math.max(0, total - answered);
  const passed = percentage >= 70;

  const formattedLevel =
    level.charAt(0).toUpperCase() + level.slice(1);

  const handleReview = () => {
    router.push({
      pathname: '/quiz/review',
      params: {
        level,
        reviewData,
      },
    });
  };

  const handleRetry = () => {
    router.replace({
      pathname: '/quiz/[quizId]',
      params: {
        quizId: level,
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.replace('/grammar/test-levels')}
        >
          <ArrowLeft size={23} color="#FFFFFF" />
        </Pressable>

        <Text style={styles.headerTitle}>Test Result</Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Result card */}
        <View style={styles.resultCard}>
          <View
            style={[
              styles.trophyContainer,
              passed ? styles.passedIcon : styles.failedIcon,
            ]}
          >
            <Trophy
              size={35}
              color={passed ? '#D18A24' : '#C9423B'}
            />
          </View>

          <Text style={styles.levelText}>
            {formattedLevel} Level
          </Text>

          <Text style={styles.resultTitle}>
            {passed ? 'Congratulations!' : 'Keep Practicing!'}
          </Text>

          <Text style={styles.resultDescription}>
            {passed
              ? 'Excellent work! You have successfully passed this test.'
              : 'You can improve your result. Review your answers and try again.'}
          </Text>

          <View style={styles.scoreCircle}>
            <Text style={styles.percentageText}>
              {percentage}%
            </Text>

            <Text style={styles.scoreLabel}>Your Score</Text>
          </View>

          <View
            style={[
              styles.statusBadge,
              passed ? styles.passedBadge : styles.failedBadge,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                passed ? styles.passedText : styles.failedText,
              ]}
            >
              {passed ? 'PASSED' : 'NOT PASSED'}
            </Text>
          </View>
        </View>

        {/* Score breakdown */}
        <View style={styles.breakdownCard}>
          <Text style={styles.sectionTitle}>
            Performance Summary
          </Text>

          <View style={styles.statRow}>
            <View style={styles.statLeft}>
              <CheckCircle size={20} color="#24945B" />
              <Text style={styles.statLabel}>Correct Answers</Text>
            </View>

            <Text style={[styles.statValue, { color: '#24945B' }]}>
              {score}
            </Text>
          </View>

          <View style={styles.statRow}>
            <View style={styles.statLeft}>
              <XCircle size={20} color="#D94B45" />
              <Text style={styles.statLabel}>Incorrect Answers</Text>
            </View>

            <Text style={[styles.statValue, { color: '#D94B45' }]}>
              {incorrect}
            </Text>
          </View>

          <View style={styles.statRow}>
            <View style={styles.statLeft}>
              <MinusCircle size={20} color="#D18A24" />
              <Text style={styles.statLabel}>Unanswered</Text>
            </View>

            <Text style={[styles.statValue, { color: '#D18A24' }]}>
              {unanswered}
            </Text>
          </View>

          <View style={styles.statRow}>
            <View style={styles.statLeft}>
              <ClipboardCheck size={20} color="#596579" />
              <Text style={styles.statLabel}>Total Questions</Text>
            </View>

            <Text style={styles.statValue}>{total}</Text>
          </View>

          {/* Progress */}
          <View style={styles.progressContainer}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>
                Overall Performance
              </Text>

              <Text style={styles.progressPercentage}>
                {percentage}%
              </Text>
            </View>

            <View style={styles.progressBackground}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${Math.min(100, percentage)}%`,
                    backgroundColor: passed ? '#24945B' : '#C9423B',
                  },
                ]}
              />
            </View>
          </View>
        </View>

        {/* Feedback */}
        <View style={styles.feedbackCard}>
          <Text style={styles.feedbackTitle}>
            {passed ? 'Well Done!' : 'Learning Tip'}
          </Text>

          <Text style={styles.feedbackText}>
            {passed
              ? 'Keep learning and practicing to strengthen your English grammar knowledge.'
              : 'Take time to understand the questions you missed. Reviewing explanations will help you improve.'}
          </Text>
        </View>

        {/* Actions */}
        <Pressable
          style={styles.reviewButton}
          onPress={handleReview}
        >
          <BookOpen size={20} color="#FFFFFF" />

          <Text style={styles.reviewButtonText}>
            Review Answers
          </Text>
        </Pressable>

        <Pressable
          style={styles.retryButton}
          onPress={handleRetry}
        >
          <RotateCcw size={19} color="#C9423B" />

          <Text style={styles.retryButtonText}>
            Try Again
          </Text>
        </Pressable>

        <Pressable
          style={styles.homeButton}
          onPress={() => router.replace('/grammar/test-levels')}
        >
          <Text style={styles.homeButtonText}>
            Back to Test Levels
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F6F8',
  },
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
  },
  scrollContent: {
    width: '100%',
    maxWidth: 750,
    alignSelf: 'center',
    padding: 16,
    paddingBottom: 35,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ECEDEF',
    marginBottom: 16,
  },
  trophyContainer: {
    width: 70,
    height: 70,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  passedIcon: {
    backgroundColor: '#FFF5E3',
  },
  failedIcon: {
    backgroundColor: '#FFF0EF',
  },
  levelText: {
    color: '#858B95',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 13,
  },
  resultTitle: {
    fontSize: 23,
    fontWeight: '800',
    color: '#24272D',
    marginTop: 7,
  },
  resultDescription: {
    fontSize: 13,
    color: '#777D87',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
  },
  scoreCircle: {
    width: 135,
    height: 135,
    borderRadius: 70,
    borderWidth: 9,
    borderColor: '#F1E1DF',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 23,
    backgroundColor: '#FFF9F8',
  },
  percentageText: {
    fontSize: 31,
    fontWeight: '900',
    color: '#C9423B',
  },
  scoreLabel: {
    fontSize: 12,
    color: '#777D87',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 17,
  },
  passedBadge: {
    backgroundColor: '#E9F7EF',
  },
  failedBadge: {
    backgroundColor: '#FDEDEC',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  passedText: {
    color: '#24945B',
  },
  failedText: {
    color: '#D94B45',
  },
  breakdownCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 18,
    borderWidth: 1,
    borderColor: '#ECEDEF',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#252830',
    marginBottom: 16,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F1F3',
  },
  statLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statLabel: {
    fontSize: 13,
    color: '#555B65',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#252830',
  },
  progressContainer: {
    marginTop: 20,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 9,
  },
  progressLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#555B65',
  },
  progressPercentage: {
    fontSize: 12,
    fontWeight: '800',
    color: '#C9423B',
  },
  progressBackground: {
    height: 9,
    backgroundColor: '#ECEEF1',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 10,
  },
  feedbackCard: {
    backgroundColor: '#FFF8F7',
    borderRadius: 14,
    padding: 17,
    borderWidth: 1,
    borderColor: '#F5DDDA',
    marginBottom: 16,
  },
  feedbackTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#C9423B',
    marginBottom: 7,
  },
  feedbackText: {
    fontSize: 13,
    color: '#626873',
    lineHeight: 21,
  },
  reviewButton: {
    minHeight: 52,
    backgroundColor: '#C9423B',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  reviewButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  retryButton: {
    minHeight: 50,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5B6B2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 11,
  },
  retryButtonText: {
    color: '#C9423B',
    fontSize: 14,
    fontWeight: '800',
  },
  homeButton: {
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  homeButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#686E78',
  },
});
