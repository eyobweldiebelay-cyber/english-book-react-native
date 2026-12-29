
import React, { useMemo, useState } from 'react';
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
  CheckCircle,
  XCircle,
  MinusCircle,
  ChevronDown,
  ChevronUp,
  BookOpen,
} from 'lucide-react-native';

type ReviewQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation?: string;
  selected: number;
};

export default function ReviewScreen() {
  const { level, reviewData } = useLocalSearchParams<{
    level?: string;
    reviewData?: string;
  }>();

  const [expanded, setExpanded] = useState<number[]>([]);

  // Safely read the review data sent from the quiz screen.
  const questions = useMemo<ReviewQuestion[]>(() => {
    try {
      if (!reviewData || typeof reviewData !== 'string') {
        return [];
      }

      const parsed = JSON.parse(reviewData);

      if (!Array.isArray(parsed)) {
        return [];
      }

      return parsed.filter(
        (item): item is ReviewQuestion =>
          item &&
          typeof item.question === 'string' &&
          Array.isArray(item.options) &&
          typeof item.answer === 'number' &&
          typeof item.selected === 'number'
      );
    } catch {
      return [];
    }
  }, [reviewData]);

  const correctCount = questions.filter(
    item => item.selected >= 0 && item.selected === item.answer
  ).length;

  const unansweredCount = questions.filter(
    item => item.selected < 0
  ).length;

  const incorrectCount =
    questions.length - correctCount - unansweredCount;

  const toggleExplanation = (index: number) => {
    setExpanded(previous =>
      previous.includes(index)
        ? previous.filter(item => item !== index)
        : [...previous, index]
    );
  };

  const getOptionStyle = (
    question: ReviewQuestion,
    optionIndex: number
  ) => {
    if (optionIndex === question.answer) {
      return styles.correctOption;
    }

    if (
      optionIndex === question.selected &&
      question.selected !== question.answer
    ) {
      return styles.wrongOption;
    }

    return styles.normalOption;
  };

  const getOptionTextStyle = (
    question: ReviewQuestion,
    optionIndex: number
  ) => {
    if (optionIndex === question.answer) {
      return styles.correctOptionText;
    }

    if (
      optionIndex === question.selected &&
      question.selected !== question.answer
    ) {
      return styles.wrongOptionText;
    }

    return styles.normalOptionText;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          style={styles.backButton}
          accessibilityLabel="Go back"
        >
          <ArrowLeft size={23} color="#FFFFFF" />
        </Pressable>

        <Text style={styles.headerTitle}>Review Answers</Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <BookOpen size={25} color="#C9423B" />
          </View>

          <Text style={styles.summaryTitle}>
            {level
              ? `${level.charAt(0).toUpperCase()}${level.slice(1)} Test Review`
              : 'Test Review'}
          </Text>

          <Text style={styles.summarySubtitle}>
            Check your answers and understand your mistakes.
          </Text>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: '#24945B' }]}>
                {correctCount}
              </Text>
              <Text style={styles.statLabel}>Correct</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: '#D94B45' }]}>
                {incorrectCount}
              </Text>
              <Text style={styles.statLabel}>Incorrect</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={[styles.statNumber, { color: '#D18A24' }]}>
                {unansweredCount}
              </Text>
              <Text style={styles.statLabel}>Unanswered</Text>
            </View>
          </View>
        </View>

        {/* Questions */}
        {questions.length === 0 ? (
          <View style={styles.emptyCard}>
            <BookOpen size={42} color="#C9423B" />

            <Text style={styles.emptyTitle}>
              No Review Data Available
            </Text>

            <Text style={styles.emptyDescription}>
              Complete a test first to review your answers.
            </Text>

            <Pressable
              style={styles.primaryButton}
              onPress={() => router.replace('/grammar/test-levels')}
            >
              <Text style={styles.primaryButtonText}>
                Back to Test Levels
              </Text>
            </Pressable>
          </View>
        ) : (
          questions.map((item, index) => {
            const isUnanswered = item.selected < 0;
            const isCorrect =
              !isUnanswered && item.selected === item.answer;

            const isExpanded = expanded.includes(index);

            return (
              <View key={`question-${index}`} style={styles.questionCard}>
                {/* Question heading */}
                <View style={styles.questionTop}>
                  <Text style={styles.questionNumber}>
                    QUESTION {index + 1}
                  </Text>

                  <View
                    style={[
                      styles.statusBadge,
                      isCorrect
                        ? styles.correctBadge
                        : isUnanswered
                          ? styles.unansweredBadge
                          : styles.wrongBadge,
                    ]}
                  >
                    {isCorrect ? (
                      <CheckCircle size={14} color="#24945B" />
                    ) : isUnanswered ? (
                      <MinusCircle size={14} color="#B8781D" />
                    ) : (
                      <XCircle size={14} color="#D94B45" />
                    )}

                    <Text
                      style={[
                        styles.statusText,
                        isCorrect
                          ? styles.correctStatusText
                          : isUnanswered
                            ? styles.unansweredStatusText
                            : styles.wrongStatusText,
                      ]}
                    >
                      {isCorrect
                        ? 'Correct'
                        : isUnanswered
                          ? 'Unanswered'
                          : 'Incorrect'}
                    </Text>
                  </View>
                </View>

                <Text style={styles.questionText}>
                  {item.question}
                </Text>

                {/* Answer options */}
                {item.options.map((option, optionIndex) => {
                  const isCorrectAnswer = optionIndex === item.answer;
                  const isSelected = optionIndex === item.selected;

                  return (
                    <View
                      key={`option-${optionIndex}`}
                      style={[
                        styles.option,
                        getOptionStyle(item, optionIndex),
                      ]}
                    >
                      <View
                        style={[
                          styles.optionLetter,
                          isCorrectAnswer
                            ? styles.correctLetter
                            : isSelected
                              ? styles.wrongLetter
                              : styles.normalLetter,
                        ]}
                      >
                        <Text
                          style={[
                            styles.optionLetterText,
                            (isCorrectAnswer || isSelected) &&
                              styles.activeLetterText,
                          ]}
                        >
                          {String.fromCharCode(65 + optionIndex)}
                        </Text>
                      </View>

                      <Text
                        style={[
                          styles.optionText,
                          getOptionTextStyle(item, optionIndex),
                        ]}
                      >
                        {option}
                      </Text>

                      {isCorrectAnswer && (
                        <CheckCircle size={19} color="#24945B" />
                      )}

                      {!isCorrectAnswer && isSelected && (
                        <XCircle size={19} color="#D94B45" />
                      )}
                    </View>
                  );
                })}

                {/* Explanation */}
                {item.explanation ? (
                  <View style={styles.explanationContainer}>
                    <Pressable
                      style={styles.explanationHeader}
                      onPress={() => toggleExplanation(index)}
                    >
                      <Text style={styles.explanationTitle}>
                        Explanation
                      </Text>

                      {isExpanded ? (
                        <ChevronUp size={20} color="#C9423B" />
                      ) : (
                        <ChevronDown size={20} color="#C9423B" />
                      )}
                    </Pressable>

                    {isExpanded && (
                      <Text style={styles.explanationText}>
                        {item.explanation}
                      </Text>
                    )}
                  </View>
                ) : null}
              </View>
            );
          })
        )}

        {questions.length > 0 && (
          <Pressable
            style={styles.primaryButton}
            onPress={() => router.replace('/grammar/test-levels')}
          >
            <Text style={styles.primaryButtonText}>
              Back to Test Levels
            </Text>
          </Pressable>
        )}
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
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ECEDEF',
  },
  summaryIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#FFF0EF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#22252B',
  },
  summarySubtitle: {
    fontSize: 13,
    color: '#777D87',
    textAlign: 'center',
    marginTop: 7,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 22,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 25,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 12,
    color: '#777D87',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 35,
    backgroundColor: '#E8E9EC',
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ECEDEF',
  },
  questionTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  questionNumber: {
    fontSize: 11,
    fontWeight: '800',
    color: '#9297A0',
    letterSpacing: 0.7,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },
  correctBadge: {
    backgroundColor: '#E9F7EF',
  },
  wrongBadge: {
    backgroundColor: '#FDEDEC',
  },
  unansweredBadge: {
    backgroundColor: '#FFF5E5',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  correctStatusText: {
    color: '#24945B',
  },
  wrongStatusText: {
    color: '#D94B45',
  },
  unansweredStatusText: {
    color: '#B8781D',
  },
  questionText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#24272D',
    lineHeight: 24,
    marginBottom: 16,
  },
  option: {
    minHeight: 49,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 11,
    paddingVertical: 9,
    borderRadius: 11,
    borderWidth: 1,
    marginBottom: 9,
    gap: 10,
  },
  normalOption: {
    backgroundColor: '#FAFAFB',
    borderColor: '#E9EAED',
  },
  correctOption: {
    backgroundColor: '#EFF9F2',
    borderColor: '#8BD1A5',
  },
  wrongOption: {
    backgroundColor: '#FFF2F1',
    borderColor: '#E9A19D',
  },
  optionLetter: {
    width: 27,
    height: 27,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  normalLetter: {
    backgroundColor: '#ECEEF1',
  },
  correctLetter: {
    backgroundColor: '#24945B',
  },
  wrongLetter: {
    backgroundColor: '#D94B45',
  },
  optionLetterText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#666D78',
  },
  activeLetterText: {
    color: '#FFFFFF',
  },
  optionText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
  },
  normalOptionText: {
    color: '#4B515B',
  },
  correctOptionText: {
    color: '#207A49',
    fontWeight: '700',
  },
  wrongOptionText: {
    color: '#C43D37',
    fontWeight: '700',
  },
  explanationContainer: {
    marginTop: 8,
    padding: 12,
    backgroundColor: '#FFF8F7',
    borderRadius: 11,
  },
  explanationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  explanationTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#C9423B',
  },
  explanationText: {
    fontSize: 13,
    color: '#555B65',
    lineHeight: 21,
    marginTop: 10,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
    marginTop: 10,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#252830',
    marginTop: 15,
  },
  emptyDescription: {
    fontSize: 13,
    color: '#777D87',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  primaryButton: {
    backgroundColor: '#C9423B',
    minHeight: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    paddingHorizontal: 20,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
