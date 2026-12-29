
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

import {
  ArrowLeft,
  Puzzle,
  CheckCircle2,
  RotateCcw,
  ArrowRight,
  Trophy,
  Lightbulb,
  Sparkles,
  Target,
  BookOpen,
  CircleHelp,
} from 'lucide-react-native';

import { safeGoBack } from '../../src/utils/navigation';

const COLORS = {
  red: '#3d6cd9',
  dark: '#202938',
  grey: '#788397',
  background: '#F5F6FA',
  white: '#FFFFFF',
  green: '#15945B',
  blue: '#3478D4',
  purple: '#8656D8',
  orange: '#E58A35',
  border: '#E6E9EF',
};

type Level = 'Beginner' | 'Intermediate' | 'Advanced';

type Question = {
  level: Level;
  words: string[];
  answer: string[];
  meaning: string;
};

const questions: Question[] = [
  {
    level: 'Beginner',
    words: ['school', 'go', 'I', 'to'],
    answer: ['I', 'go', 'to', 'school.'],
    meaning: 'A simple sentence about going to school.',
  },
  {
    level: 'Beginner',
    words: ['is', 'beautiful', 'The', 'flower'],
    answer: ['The', 'flower', 'is', 'beautiful.'],
    meaning: 'Describe something using an adjective.',
  },
  {
    level: 'Beginner',
    words: ['playing', 'are', 'They', 'football'],
    answer: ['They', 'are', 'playing', 'football.'],
    meaning: 'Use the present continuous tense.',
  },
  {
    level: 'Beginner',
    words: ['likes', 'She', 'reading', 'books'],
    answer: ['She', 'likes', 'reading', 'books.'],
    meaning: 'Talk about an activity someone enjoys.',
  },
  {
    level: 'Intermediate',
    words: ['every', 'English', 'I', 'practice', 'day'],
    answer: ['I', 'practice', 'English', 'every', 'day.'],
    meaning: 'Describe a daily habit.',
  },
  {
    level: 'Intermediate',
    words: ['because', 'happy', 'was', 'I', 'passed', 'I', 'the', 'exam'],
    answer: ['I', 'was', 'happy', 'because', 'I', 'passed', 'the', 'exam.'],
    meaning: 'Join ideas using the word because.',
  },
  {
    level: 'Intermediate',
    words: ['tomorrow', 'will', 'visit', 'We', 'museum', 'the'],
    answer: ['We', 'will', 'visit', 'the', 'museum', 'tomorrow.'],
    meaning: 'Use the simple future tense.',
  },
  {
    level: 'Intermediate',
    words: ['although', 'raining', 'was', 'it', 'went', 'we', 'outside'],
    answer: ['Although', 'it', 'was', 'raining', 'we', 'went', 'outside.'],
    meaning: 'Connect contrasting ideas using although.',
  },
  {
    level: 'Advanced',
    words: ['success', 'hard', 'requires', 'work', 'and', 'dedication'],
    answer: ['Success', 'requires', 'hard', 'work', 'and', 'dedication.'],
    meaning: 'Build a sentence with a clear subject and verb.',
  },
  {
    level: 'Advanced',
    words: ['the', 'Although', 'was', 'difficult', 'completed', 'assignment', 'she', 'the'],
    answer: ['Although', 'the', 'assignment', 'was', 'difficult', 'she', 'completed', 'the', 'assignment.'],
    meaning: 'Build a complex sentence using although.',
  },
];

const shuffleWords = (words: string[]) => {
  const result = [...words];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
};

export default function SentenceBuilderScreen() {
  const [level, setLevel] = useState<Level>('Beginner');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<
    'correct' | 'incorrect' | null
  >(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);

  const levelQuestions = questions.filter(
    (question) => question.level === level
  );

  const currentQuestion = levelQuestions[questionIndex];

  const progress = levelQuestions.length
    ? completed.filter((index) => index < levelQuestions.length).length /
      levelQuestions.length
    : 0;

  const startQuestion = (
    nextLevel: Level,
    index: number
  ) => {
    const filtered = questions.filter(
      (question) => question.level === nextLevel
    );

    setLevel(nextLevel);
    setQuestionIndex(index);
    setSelectedWords([]);
    setAvailableWords(shuffleWords(filtered[index].answer));
    setFeedback(null);
    setShowHint(false);
  };

  const changeLevel = (newLevel: Level) => {
    setScore(0);
    setCompleted([]);
    startQuestion(newLevel, 0);
  };

  const chooseWord = (word: string, index: number) => {
    if (feedback) return;

    setSelectedWords((previous) => [...previous, word]);

    setAvailableWords((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  const removeWord = (word: string, index: number) => {
    if (feedback) return;

    setAvailableWords((previous) => [...previous, word]);

    setSelectedWords((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  const resetSentence = () => {
    if (!currentQuestion) return;

    setSelectedWords([]);
    setAvailableWords(shuffleWords(currentQuestion.answer));
    setFeedback(null);
    setShowHint(false);
  };

  const checkAnswer = () => {
    if (!currentQuestion || selectedWords.length === 0) return;

    const userAnswer = selectedWords.join(' ').replace(/[.!?]$/, '');
    const correctAnswer = currentQuestion.answer
      .join(' ')
      .replace(/[.!?]$/, '');

    const isCorrect =
      userAnswer.toLowerCase() === correctAnswer.toLowerCase();

    if (isCorrect) {
      setFeedback('correct');

      if (!completed.includes(questionIndex)) {
        setScore((previous) => previous + 1);
        setCompleted((previous) => [...previous, questionIndex]);
      }
    } else {
      setFeedback('incorrect');
    }
  };

  const nextQuestion = () => {
    if (questionIndex < levelQuestions.length - 1) {
      startQuestion(level, questionIndex + 1);
    } else {
      setFeedback(null);
      setSelectedWords([]);
      setAvailableWords([]);
    }
  };

  const restartLevel = () => {
    setScore(0);
    setCompleted([]);
    startQuestion(level, 0);
  };

  const isFinished = !currentQuestion;

  const correctSentence = currentQuestion
    ? currentQuestion.answer.join(' ')
    : '';

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        style="light"
    
      />

      {/* HEADER */}
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => safeGoBack()}
        >
          <ArrowLeft size={27} color="#FFFFFF" />
        </Pressable>

        <Text style={styles.headerTitle}>
         Sentence Builder
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* INTRODUCTION */}
        <View style={styles.intro}>
          <View style={styles.introIcon}>
            <Puzzle size={27} color={COLORS.red} />
          </View>

          <View style={styles.introText}>
            <Text style={styles.title}>Sentence Builder</Text>
            <Text style={styles.subtitle}>
              Arrange words and build correct sentences.
            </Text>
          </View>
        </View>

        {/* SCORE CARD */}
        <View style={styles.scoreCard}>
          <View style={styles.scoreItem}>
            <View style={styles.scoreIcon}>
              <Trophy size={19} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.scoreNumber}>{score}</Text>
              <Text style={styles.scoreLabel}>Your score</Text>
            </View>
          </View>

          <View style={styles.scoreDivider} />

          <View style={styles.scoreItem}>
            <View style={[styles.scoreIcon, { backgroundColor: '#3478D4' }]}>
              <Target size={19} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.scoreNumber}>
                {completed.length}/{levelQuestions.length}
              </Text>
              <Text style={styles.scoreLabel}>Completed</Text>
            </View>
          </View>
        </View>

        {/* LEVEL SELECTOR */}
        <Text style={styles.sectionTitle}>Choose your level</Text>

        <View style={styles.levelRow}>
          {(['Beginner', 'Intermediate', 'Advanced'] as Level[]).map(
            (item) => {
              const active = level === item;

              return (
                <Pressable
                  key={item}
                  onPress={() => changeLevel(item)}
                  style={[
                    styles.levelButton,
                    active && styles.activeLevelButton,
                  ]}
                >
                  <Text
                    style={[
                      styles.levelText,
                      active && styles.activeLevelText,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              );
            }
          )}
        </View>

        {isFinished ? (
          /* COMPLETION SCREEN */
          <View style={styles.finishedCard}>
            <View style={styles.finishedIcon}>
              <Trophy size={42} color="#E5A12D" />
            </View>

            <Text style={styles.finishedTitle}>
              Level Completed!
            </Text>

            <Text style={styles.finishedDescription}>
              You completed all the sentences in this level.
            </Text>

            <Text style={styles.finishedScore}>
              {score} / {levelQuestions.length}
            </Text>

            <Pressable
              style={styles.primaryButton}
              onPress={restartLevel}
            >
              <RotateCcw size={19} color="#FFFFFF" />
              <Text style={styles.primaryButtonText}>
                Practice Again
              </Text>
            </Pressable>
          </View>
        ) : (
          <>
            {/* PROGRESS */}
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>
                Question {questionIndex + 1} of {levelQuestions.length}
              </Text>

              <Text style={styles.progressPercent}>
                {Math.round(progress * 100)}%
              </Text>
            </View>

            <View style={styles.progressBackground}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progress * 100}%` },
                ]}
              />
            </View>

            {/* QUESTION CARD */}
            <View style={styles.questionCard}>
              <View style={styles.questionBadge}>
                <BookOpen size={16} color={COLORS.blue} />
                <Text style={styles.questionBadgeText}>
                  BUILD A SENTENCE
                </Text>
              </View>

              <Text style={styles.questionTitle}>
                Put the words in the correct order.
              </Text>

              <Text style={styles.questionDescription}>
                Tap the word cards below to arrange them into a
                meaningful English sentence.
              </Text>

              {/* SELECTED WORDS */}
              <Text style={styles.answerLabel}>
                YOUR SENTENCE
              </Text>

              <View style={styles.answerBox}>
                {selectedWords.length === 0 ? (
                  <Text style={styles.placeholder}>
                    Your sentence will appear here...
                  </Text>
                ) : (
                  <View style={styles.wordContainer}>
                    {selectedWords.map((word, index) => (
                      <Pressable
                        key={`${word}-${index}`}
                        onPress={() => removeWord(word, index)}
                        style={styles.selectedWord}
                      >
                        <Text style={styles.selectedWordText}>
                          {word}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                )}
              </View>

              <Text style={styles.tapHint}>
                Tap a word in your sentence to remove it.
              </Text>

              {/* AVAILABLE WORDS */}
              <View style={styles.wordsHeading}>
                <Text style={styles.answerLabel}>
                  AVAILABLE WORDS
                </Text>
                <Text style={styles.wordsCount}>
                  {availableWords.length} remaining
                </Text>
              </View>

              <View style={styles.wordContainer}>
                {availableWords.map((word, index) => (
                  <Pressable
                    key={`${word}-${index}`}
                    onPress={() => chooseWord(word, index)}
                    style={styles.availableWord}
                  >
                    <Text style={styles.availableWordText}>
                      {word}
                    </Text>
                  </Pressable>
                ))}
              </View>

              {/* HINT */}
              <Pressable
                style={styles.hintButton}
                onPress={() => setShowHint((previous) => !previous)}
              >
                <Lightbulb size={18} color="#D98B22" />
                <Text style={styles.hintText}>
                  {showHint ? 'Hide hint' : 'Need a hint?'}
                </Text>
              </Pressable>

              {showHint && (
                <View style={styles.hintBox}>
                  <Text style={styles.hintDescription}>
                    {currentQuestion.meaning}
                  </Text>
                </View>
              )}

              {/* ACTION BUTTONS */}
              <View style={styles.actionRow}>
                <Pressable
                  style={styles.resetButton}
                  onPress={resetSentence}
                >
                  <RotateCcw size={18} color={COLORS.red} />
                  <Text style={styles.resetText}>Reset</Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.checkButton,
                    selectedWords.length === 0 &&
                      styles.disabledButton,
                  ]}
                  onPress={checkAnswer}
                  disabled={selectedWords.length === 0 || !!feedback}
                >
                  <CheckCircle2 size={19} color="#FFFFFF" />
                  <Text style={styles.checkText}>
                    Check Answer
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* FEEDBACK */}
            {feedback && (
              <View
                style={[
                  styles.feedbackCard,
                  feedback === 'correct'
                    ? styles.correctCard
                    : styles.incorrectCard,
                ]}
              >
                <View style={styles.feedbackHeading}>
                  <CheckCircle2
                    size={23}
                    color={
                      feedback === 'correct'
                        ? COLORS.green
                        : COLORS.red
                    }
                  />

                  <Text
                    style={[
                      styles.feedbackTitle,
                      {
                        color:
                          feedback === 'correct'
                            ? COLORS.green
                            : COLORS.red,
                      },
                    ]}
                  >
                    {feedback === 'correct'
                      ? 'Excellent! Correct answer.'
                      : 'Not quite! Try again.'}
                  </Text>
                </View>

                {feedback === 'incorrect' && (
                  <Text style={styles.correctAnswer}>
                    Tap Reset to try arranging the words again.
                  </Text>
                )}

                {feedback === 'correct' && (
                  <>
                    <Text style={styles.correctAnswer}>
                      {correctSentence}
                    </Text>

                    <Pressable
                      style={styles.nextButton}
                      onPress={nextQuestion}
                    >
                      <Text style={styles.nextButtonText}>
                        {questionIndex === levelQuestions.length - 1
                          ? 'Finish Level'
                          : 'Next Sentence'}
                      </Text>
                      <ArrowRight size={19} color="#FFFFFF" />
                    </Pressable>
                  </>
                )}
              </View>
            )}
          </>
        )}

        {/* LEARNING TIP */}
        <View style={styles.tipCard}>
          <View style={styles.tipIcon}>
            <Lightbulb size={21} color={COLORS.orange} />
          </View>

          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Learning Tip</Text>
            <Text style={styles.tipDescription}>
              A basic English sentence usually follows this order:
              Subject + Verb + Object. For example: "She reads books."
            </Text>
          </View>
        </View>

        <Text style={styles.footer}>
          Practice makes your English stronger!
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    height: 85,
    width: '100%',
    backgroundColor: COLORS.red,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  backButton: {
    position: 'absolute',
    left: 4,
    top: 0,
    bottom: 0,
    width: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  container: {
    padding: 17,
    paddingBottom: 40,
    width: '100%',
    maxWidth: 700,
    alignSelf: 'center',
  },

  intro: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 19,
  },

  introIcon: {
    width: 55,
    height: 55,
    borderRadius: 17,
    backgroundColor: '#FFE8E7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  introText: {
    flex: 1,
    marginLeft: 12,
  },

  title: {
    color: COLORS.dark,
    fontSize: 22,
    fontWeight: 'bold',
  },

  subtitle: {
    color: COLORS.grey,
    fontSize: 12,
    marginTop: 4,
  },

  scoreCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginBottom: 23,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  scoreItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  scoreIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },

  scoreNumber: {
    color: COLORS.dark,
    fontSize: 18,
    fontWeight: 'bold',
  },

  scoreLabel: {
    color: COLORS.grey,
    fontSize: 11,
    marginTop: 2,
  },

  scoreDivider: {
    width: 1,
    height: 38,
    backgroundColor: COLORS.border,
  },

  sectionTitle: {
    color: COLORS.dark,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  levelRow: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 22,
  },

  levelButton: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 11,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  activeLevelButton: {
    backgroundColor: COLORS.red,
    borderColor: COLORS.red,
  },

  levelText: {
    color: COLORS.grey,
    fontSize: 11,
    fontWeight: 'bold',
  },

  activeLevelText: {
    color: COLORS.white,
  },

  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 9,
  },

  progressLabel: {
    color: COLORS.dark,
    fontSize: 13,
    fontWeight: 'bold',
  },

  progressPercent: {
    color: COLORS.red,
    fontSize: 12,
    fontWeight: 'bold',
  },

  progressBackground: {
    height: 8,
    borderRadius: 8,
    backgroundColor: '#E4E6ED',
    overflow: 'hidden',
    marginBottom: 17,
  },

  progressFill: {
    height: '100%',
    backgroundColor: COLORS.green,
    borderRadius: 8,
  },

  questionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 19,
    padding: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  questionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    alignSelf: 'flex-start',
    backgroundColor: '#EAF2FF',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },

  questionBadgeText: {
    color: COLORS.blue,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },

  questionTitle: {
    color: COLORS.dark,
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 17,
  },

  questionDescription: {
    color: COLORS.grey,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 7,
    marginBottom: 20,
  },

  answerLabel: {
    color: COLORS.dark,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 0.7,
  },

  answerBox: {
    minHeight: 85,
    backgroundColor: '#F7F9FC',
    borderWidth: 1.5,
    borderColor: '#CBD7E7',
    borderStyle: 'dashed',
    borderRadius: 13,
    marginTop: 10,
    padding: 12,
    justifyContent: 'center',
  },

  placeholder: {
    color: '#A0A8B5',
    fontSize: 13,
    textAlign: 'center',
  },

  wordContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
    marginTop: 12,
  },

  selectedWord: {
    backgroundColor: '#E9F2FF',
    borderWidth: 1,
    borderColor: '#AFC9EE',
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 10,
  },

  selectedWordText: {
    color: '#245D9E',
    fontSize: 14,
    fontWeight: 'bold',
  },

  tapHint: {
    color: '#9AA1AE',
    fontSize: 10,
    marginTop: 8,
  },

  wordsHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 25,
  },

  wordsCount: {
    color: COLORS.grey,
    fontSize: 11,
  },

  availableWord: {
    backgroundColor: '#FFF0EF',
    borderWidth: 1,
    borderColor: '#F4CECB',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 10,
  },

  availableWordText: {
    color: COLORS.red,
    fontSize: 14,
    fontWeight: 'bold',
  },

  hintButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 22,
    alignSelf: 'flex-start',
  },

  hintText: {
    color: COLORS.orange,
    fontSize: 13,
    fontWeight: 'bold',
  },

  hintBox: {
    backgroundColor: '#FFF8E9',
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },

  hintDescription: {
    color: '#8B641F',
    fontSize: 12,
    lineHeight: 19,
  },

  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
  },

  resetButton: {
    flex: 0.85,
    height: 49,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1C4C1',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },

  resetText: {
    color: COLORS.red,
    fontSize: 13,
    fontWeight: 'bold',
  },

  checkButton: {
    flex: 1.5,
    height: 49,
    borderRadius: 12,
    backgroundColor: COLORS.red,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  disabledButton: {
    opacity: 0.5,
  },

  checkText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: 'bold',
  },

  feedbackCard: {
    padding: 16,
    borderRadius: 15,
    marginTop: 16,
    borderWidth: 1,
  },

  correctCard: {
    backgroundColor: '#EDFAF3',
    borderColor: '#B9E8CE',
  },

  incorrectCard: {
    backgroundColor: '#FFF0EF',
    borderColor: '#F3C7C4',
  },

  feedbackHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  feedbackTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    flex: 1,
  },

  correctAnswer: {
    color: COLORS.dark,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 13,
  },

  nextButton: {
    backgroundColor: COLORS.green,
    borderRadius: 11,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 16,
  },

  nextButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
  },

  tipCard: {
    backgroundColor: '#FFF8E9',
    borderRadius: 15,
    padding: 15,
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
  },

  tipIcon: {
    width: 37,
    height: 37,
    borderRadius: 11,
    backgroundColor: '#FFECC5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  tipContent: {
    flex: 1,
  },

  tipTitle: {
    color: '#79551C',
    fontSize: 14,
    fontWeight: 'bold',
  },

  tipDescription: {
    color: '#8B6B37',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 5,
  },

  finishedCard: {
    backgroundColor: COLORS.white,
    borderRadius: 19,
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 10,
  },

  finishedIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFF5DF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  finishedTitle: {
    color: COLORS.dark,
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 18,
  },

  finishedDescription: {
    color: COLORS.grey,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 9,
  },

  finishedScore: {
    color: COLORS.green,
    fontSize: 32,
    fontWeight: 'bold',
    marginVertical: 18,
  },

  primaryButton: {
    backgroundColor: COLORS.red,
    borderRadius: 12,
    paddingHorizontal: 22,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  primaryButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
  },

  footer: {
    color: COLORS.grey,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 23,
  },
});
