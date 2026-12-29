
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  XCircle,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Trophy,
  Clock3,
} from 'lucide-react-native';

const COLORS = {
  primary: 'hsla(242, 83%, 53%, 0.67)',
  background: '#F7F8FC',
  text: '#252A38',
  muted: '#7B8190',
  border: '#EEF0F4',
  green: 'rgb(57, 81, 71)',
  red: 'rgb(61, 95, 217)',
};

type Question = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

type Passage = {
  title: string;
  level: string;
  duration: string;
  category: string;
  content: string;
  questions: Question[];
};

const PASSAGES: Passage[] = [
  {
    title: 'The Importance of Education',
    level: 'Beginner',
    duration: '5 min',
    category: 'Education',
    content:
      'Education plays an important role in our lives. It helps people gain knowledge, develop skills, and understand the world around them. Through education, students learn how to read, write, communicate, and solve problems. Education also creates opportunities for better jobs and a brighter future. Every person should have the chance to receive a good education because learning continues throughout life.',
    questions: [
      {
        question: 'What is the main idea of the passage?',
        options: [
          'The importance of education',
          'How to find a job',
          'Different types of schools',
          'The history of reading',
        ],
        answer: 0,
        explanation:
          'The passage explains how education helps people gain knowledge, develop skills, and improve their future.',
      },
      {
        question: 'What does education help people develop?',
        options: [
          'Only physical strength',
          'Knowledge and skills',
          'Expensive habits',
          'Travel experience',
        ],
        answer: 1,
        explanation:
          'Education helps people gain knowledge and develop useful skills.',
      },
      {
        question: 'According to the passage, learning continues...',
        options: [
          'Only at school',
          'Until graduation',
          'Throughout life',
          'Only during childhood',
        ],
        answer: 2,
        explanation:
          'The passage explains that learning continues throughout life.',
      },
    ],
  },
  {
    title: 'A Healthy Lifestyle',
    level: 'Intermediate',
    duration: '6 min',
    category: 'Health',
    content:
      'A healthy lifestyle is important for both the body and the mind. People can improve their health by eating balanced meals, drinking enough water, and exercising regularly. Getting enough sleep is also necessary because it gives the body time to rest and recover. In addition, spending time with family and friends can improve emotional well-being. Small healthy habits, when practiced every day, can make a big difference over time.',
    questions: [
      {
        question: 'What is the passage mainly about?',
        options: [
          'Different sports',
          'A healthy lifestyle',
          'Cooking recipes',
          'The importance of money',
        ],
        answer: 1,
        explanation:
          'The passage describes daily habits that support physical and mental health.',
      },
      {
        question: 'Why is getting enough sleep important?',
        options: [
          'It helps the body rest and recover',
          'It replaces exercise',
          'It makes people hungry',
          'It prevents people from learning',
        ],
        answer: 0,
        explanation:
          'Sleep gives the body time to rest and recover.',
      },
      {
        question: 'What can improve emotional well-being?',
        options: [
          'Avoiding everyone',
          'Working all night',
          'Spending time with family and friends',
          'Skipping meals',
        ],
        answer: 2,
        explanation:
          'Spending time with family and friends can improve emotional well-being.',
      },
    ],
  },
  {
    title: 'Technology in Daily Life',
    level: 'Intermediate',
    duration: '7 min',
    category: 'Technology',
    content:
      'Technology has become an important part of modern life. People use smartphones and computers to communicate, study, work, and find information. Students can attend online classes and access educational materials from different places. Businesses also use technology to improve their services and save time. However, people should use technology responsibly. Spending too much time on electronic devices can affect sleep and reduce face-to-face communication. A good balance helps people enjoy the benefits of technology without depending on it too much.',
    questions: [
      {
        question: 'How do students use technology?',
        options: [
          'Only for entertainment',
          'To attend online classes and access learning materials',
          'To avoid studying',
          'Only to play games',
        ],
        answer: 1,
        explanation:
          'Students use technology for online classes and educational materials.',
      },
      {
        question: 'What is one possible problem of using devices too much?',
        options: [
          'Better communication',
          'More exercise',
          'Sleep problems',
          'Improved eyesight',
        ],
        answer: 2,
        explanation:
          'Excessive device use can affect sleep and reduce face-to-face communication.',
      },
      {
        question: 'What does the passage recommend?',
        options: [
          'Never use technology',
          'Use technology responsibly and maintain balance',
          'Use devices all day',
          'Stop communicating with people',
        ],
        answer: 1,
        explanation:
          'The passage recommends balancing technology use with other parts of life.',
      },
    ],
  },
];

export default function ReadingPracticeScreen() {
  const [passageIndex, setPassageIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const passage = PASSAGES[passageIndex];
  const question = passage.questions[questionIndex];
  const totalQuestions = passage.questions.length;

  const resetExercise = () => {
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setChecked(false);
    setScore(0);
    setCompleted(false);
  };

  const selectPassage = (index: number) => {
    if (index < 0 || index >= PASSAGES.length) return;

    setPassageIndex(index);
    resetExercise();
  };

  const checkAnswer = () => {
    if (selectedAnswer === null || checked) return;

    setChecked(true);

    if (selectedAnswer === question.answer) {
      setScore((previous) => previous + 1);
    }
  };

  const nextQuestion = () => {
    if (!checked) return;

    if (questionIndex < totalQuestions - 1) {
      setQuestionIndex((previous) => previous + 1);
      setSelectedAnswer(null);
      setChecked(false);
    } else {
      setCompleted(true);
    }
  };

  const startNextPassage = () => {
    const nextIndex = (passageIndex + 1) % PASSAGES.length;
    setPassageIndex(nextIndex);
    resetExercise();
  };

  const progress = completed
    ? 100
    : ((questionIndex + 1) / totalQuestions) * 100;

  return (
    <SafeAreaView style={styles.root}>
      {/* Screen header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
            } else {
              router.replace('/reading-writing');
            }
          }}
          style={styles.backButton}
          hitSlop={10}
        >
          <ArrowLeft size={23} color="#FFFFFF" />
        </Pressable>

        <Text style={styles.headerTitle}>Reading Practice</Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.container}>
          {/* Introduction */}
          <View style={styles.topRow}>
            <View style={styles.topText}>
              <Text style={styles.eyebrow}>READING COMPREHENSION</Text>
              <Text style={styles.heading}>Practice Reading</Text>
              <Text style={styles.subheading}>
                Read carefully and test your understanding.
              </Text>
            </View>

            <View style={styles.topIcon}>
              <BookOpen size={25} color={COLORS.primary} />
            </View>
          </View>

          {/* Passage selector */}
          <View style={styles.passageSelector}>
            <View style={styles.selectorHeader}>
              <Text style={styles.selectorTitle}>Choose a passage</Text>
              <Text style={styles.selectorCount}>
                {passageIndex + 1} of {PASSAGES.length}
              </Text>
            </View>

            <View style={styles.passageList}>
              {PASSAGES.map((item, index) => (
                <Pressable
                  key={item.title}
                  onPress={() => selectPassage(index)}
                  style={[
                    styles.passageChip,
                    passageIndex === index && styles.activePassageChip,
                  ]}
                >
                  <Text
                    style={[
                      styles.passageChipText,
                      passageIndex === index &&
                        styles.activePassageChipText,
                    ]}
                  >
                    Passage {index + 1}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {!completed ? (
            <>
              {/* Reading passage */}
              <View style={styles.passageCard}>
                <View style={styles.passageMeta}>
                  <Text style={styles.categoryTag}>{passage.category}</Text>

                  <View style={styles.metaItem}>
                    <Clock3 size={13} color={COLORS.muted} />
                    <Text style={styles.metaText}>{passage.duration}</Text>
                  </View>

                  <Text style={styles.levelText}>{passage.level}</Text>
                </View>

                <Text style={styles.passageTitle}>{passage.title}</Text>

                <Text style={styles.readInstruction}>
                  Read the following passage carefully.
                </Text>

                <View style={styles.passageDivider} />

                <Text style={styles.passageContent}>
                  {passage.content}
                </Text>
              </View>

              {/* Progress */}
              <View style={styles.progressCard}>
                <View style={styles.progressHeader}>
                  <Text style={styles.progressTitle}>Your progress</Text>
                  <Text style={styles.progressNumber}>
                    {questionIndex + 1}/{totalQuestions}
                  </Text>
                </View>

                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${progress}%` },
                    ]}
                  />
                </View>
              </View>

              {/* Questions */}
              <View style={styles.questionCard}>
                <Text style={styles.questionLabel}>
                  QUESTION {questionIndex + 1}
                </Text>

                <Text style={styles.questionText}>
                  {question.question}
                </Text>

                {question.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = question.answer === index;

                  return (
                    <Pressable
                      key={`${questionIndex}-${index}`}
                      disabled={checked}
                      onPress={() => setSelectedAnswer(index)}
                      style={[
                        styles.option,
                        isSelected && !checked && styles.selectedOption,
                        checked && isCorrect && styles.correctOption,
                        checked &&
                          isSelected &&
                          !isCorrect &&
                          styles.wrongOption,
                      ]}
                    >
                      <View
                        style={[
                          styles.optionLetter,
                          isSelected && !checked &&
                            styles.selectedOptionLetter,
                          checked && isCorrect &&
                            styles.correctOptionLetter,
                        ]}
                      >
                        <Text
                          style={[
                            styles.optionLetterText,
                            isSelected && !checked &&
                              styles.selectedOptionLetterText,
                            checked && isCorrect &&
                              styles.correctOptionLetterText,
                          ]}
                        >
                          {String.fromCharCode(65 + index)}
                        </Text>
                      </View>

                      <Text
                        style={[
                          styles.optionText,
                          isSelected && !checked &&
                            styles.selectedOptionText,
                          checked && isCorrect &&
                            styles.correctOptionText,
                          checked &&
                            isSelected &&
                            !isCorrect &&
                            styles.wrongOptionText,
                        ]}
                      >
                        {option}
                      </Text>

                      {checked && isCorrect && (
                        <CheckCircle2 size={19} color={COLORS.green} />
                      )}

                      {checked && isSelected && !isCorrect && (
                        <XCircle size={19} color={COLORS.red} />
                      )}
                    </Pressable>
                  );
                })}

                {/* Feedback */}
                {checked && (
                  <View
                    style={[
                      styles.feedback,
                      selectedAnswer === question.answer
                        ? styles.correctFeedback
                        : styles.wrongFeedback,
                    ]}
                  >
                    <View style={styles.feedbackHeading}>
                      {selectedAnswer === question.answer ? (
                        <CheckCircle2 size={19} color={COLORS.green} />
                      ) : (
                        <XCircle size={19} color={COLORS.red} />
                      )}

                      <Text
                        style={[
                          styles.feedbackTitle,
                          {
                            color:
                              selectedAnswer === question.answer
                                ? COLORS.green
                                : COLORS.red,
                          },
                        ]}
                      >
                        {selectedAnswer === question.answer
                          ? 'Excellent! Correct answer.'
                          : 'Not quite. Learn from this answer.'}
                      </Text>
                    </View>

                    <Text style={styles.feedbackDescription}>
                      {question.explanation}
                    </Text>
                  </View>
                )}

                {!checked ? (
                  <Pressable
                    disabled={selectedAnswer === null}
                    onPress={checkAnswer}
                    style={[
                      styles.primaryButton,
                      selectedAnswer === null && styles.disabledButton,
                    ]}
                  >
                    <Text style={styles.primaryButtonText}>
                      Check Answer
                    </Text>
                    <ChevronRight size={19} color="#FFFFFF" />
                  </Pressable>
                ) : (
                  <Pressable
                    onPress={nextQuestion}
                    style={styles.primaryButton}
                  >
                    <Text style={styles.primaryButtonText}>
                      {questionIndex === totalQuestions - 1
                        ? 'View Results'
                        : 'Next Question'}
                    </Text>
                    <ChevronRight size={19} color="#FFFFFF" />
                  </Pressable>
                )}
              </View>

              {/* Passage navigation */}
              <View style={styles.navigationRow}>
                <Pressable
                  disabled={passageIndex === 0}
                  onPress={() => selectPassage(passageIndex - 1)}
                  style={[
                    styles.navButton,
                    passageIndex === 0 && styles.disabledNavButton,
                  ]}
                >
                  <ChevronLeft
                    size={18}
                    color={passageIndex === 0 ? '#B8BBC4' : COLORS.text}
                  />
                  <Text style={styles.navButtonText}>
                    Previous Passage
                  </Text>
                </Pressable>

                <Pressable
                  disabled={passageIndex === PASSAGES.length - 1}
                  onPress={() => selectPassage(passageIndex + 1)}
                  style={[
                    styles.navButton,
                    passageIndex === PASSAGES.length - 1 &&
                      styles.disabledNavButton,
                  ]}
                >
                  <Text style={styles.navButtonText}>Next Passage</Text>
                  <ChevronRight
                    size={18}
                    color={
                      passageIndex === PASSAGES.length - 1
                        ? '#B8BBC4'
                        : COLORS.text
                    }
                  />
                </Pressable>
              </View>
            </>
          ) : (
            /* Completion screen */
            <View style={styles.resultCard}>
              <View style={styles.trophyCircle}>
                <Trophy size={37} color="#D99A26" />
              </View>

              <Text style={styles.resultTitle}>Passage Completed!</Text>

              <Text style={styles.resultDescription}>
                You have finished reading and answered all the questions.
              </Text>

              <View style={styles.scoreBox}>
                <Text style={styles.scoreLabel}>YOUR SCORE</Text>
                <Text style={styles.scoreValue}>
                  {score}/{totalQuestions}
                </Text>
                <Text style={styles.scorePercentage}>
                  {Math.round((score / totalQuestions) * 100)}% correct
                </Text>
              </View>

              <Text style={styles.encouragement}>
                {score === totalQuestions
                  ? 'Outstanding work! You answered every question correctly.'
                  : score >= 2
                    ? 'Good job! Keep practising to improve your reading.'
                    : 'Keep learning! Read the passage again and try once more.'}
              </Text>

              <Pressable
                onPress={resetExercise}
                style={styles.primaryButton}
              >
                <RotateCcw size={18} color="#FFFFFF" />
                <Text style={styles.primaryButtonText}>Try Again</Text>
              </Pressable>

              <Pressable
                onPress={startNextPassage}
                style={styles.secondaryButton}
              >
                <Text style={styles.secondaryButtonText}>
                  {passageIndex === PASSAGES.length - 1
                    ? 'Start from First Passage'
                    : 'Continue to Next Passage'}
                </Text>
                <ChevronRight size={18} color={COLORS.primary} />
              </Pressable>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    height: 58,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
  },
  headerRight: {
    width: 36,
  },
  scrollContent: {
    paddingBottom: 35,
  },
  container: {
    width: '100%',
    maxWidth: 700,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 20,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  topText: {
    flex: 1,
    paddingRight: 10,
  },
  eyebrow: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.1,
  },
  heading: {
    color: COLORS.text,
    fontSize: 23,
    fontWeight: '900',
    marginTop: 5,
  },
  subheading: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 5,
  },
  topIcon: {
    width: 52,
    height: 52,
    borderRadius: 17,
    backgroundColor: '#FCEBEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  passageSelector: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selectorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  selectorTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '800',
  },
  selectorCount: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '700',
  },
  passageList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  passageChip: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 11,
    backgroundColor: '#F3F4F7',
  },
  activePassageChip: {
    backgroundColor: COLORS.primary,
  },
  passageChipText: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '800',
  },
  activePassageChipText: {
    color: '#FFFFFF',
  },
  passageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 19,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  passageMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 11,
  },
  categoryTag: {
    color: COLORS.primary,
    backgroundColor: '#FCEBEA',
    fontSize: 10,
    fontWeight: '800',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 7,
    overflow: 'hidden',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '600',
  },
  levelText: {
    color: '#1687A5',
    fontSize: 10,
    fontWeight: '800',
  },
  passageTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '900',
    lineHeight: 27,
    marginTop: 17,
  },
  readInstruction: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 7,
  },
  passageDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 16,
  },
  passageContent: {
    color: '#454B59',
    fontSize: 14,
    lineHeight: 25,
    textAlign: 'left',
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 15,
    marginTop: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 11,
  },
  progressTitle: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '800',
  },
  progressNumber: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '900',
  },
  progressTrack: {
    height: 7,
    backgroundColor: '#F0F0F3',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 10,
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 18,
    marginTop: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  questionLabel: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  questionText: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '800',
    lineHeight: 25,
    marginTop: 9,
    marginBottom: 17,
  },
  option: {
    minHeight: 53,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 10,
    gap: 11,
  },
  selectedOption: {
    backgroundColor: '#FFF5F4',
    borderColor: COLORS.primary,
  },
  correctOption: {
    backgroundColor: '#EFF9F3',
    borderColor: COLORS.green,
  },
  wrongOption: {
    backgroundColor: '#FFF1F0',
    borderColor: COLORS.red,
  },
  optionLetter: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: '#F1F2F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedOptionLetter: {
    backgroundColor: COLORS.primary,
  },
  correctOptionLetter: {
    backgroundColor: COLORS.green,
  },
  optionLetterText: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '900',
  },
  selectedOptionLetterText: {
    color: '#FFFFFF',
  },
  correctOptionLetterText: {
    color: '#FFFFFF',
  },
  optionText: {
    flex: 1,
    color: '#454B59',
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '600',
  },
  selectedOptionText: {
    color: COLORS.primary,
  },
  correctOptionText: {
    color: COLORS.green,
  },
  wrongOptionText: {
    color: COLORS.red,
  },
  feedback: {
    borderRadius: 13,
    padding: 13,
    marginTop: 5,
    marginBottom: 14,
  },
  correctFeedback: {
    backgroundColor: '#EFF9F3',
  },
  wrongFeedback: {
    backgroundColor: '#FFF1F0',
  },
  feedbackHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  feedbackTitle: {
    flex: 1,
    fontSize: 12,
    fontWeight: '900',
  },
  feedbackDescription: {
    color: '#555B68',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
  },
  primaryButton: {
    minHeight: 51,
    backgroundColor: COLORS.primary,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 13,
    paddingHorizontal: 15,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },
  disabledButton: {
    backgroundColor: '#C9CBD1',
  },
  navigationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 17,
    gap: 10,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    flex: 1,
    gap: 4,
  },
  disabledNavButton: {
    opacity: 0.5,
  },
  navButtonText: {
    color: COLORS.text,
    fontSize: 10,
    fontWeight: '800',
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 21,
    padding: 22,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  trophyCircle: {
    width: 76,
    height: 76,
    borderRadius: 25,
    backgroundColor: '#FFF5DF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 17,
  },
  resultTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '900',
  },
  resultDescription: {
    color: COLORS.muted,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 8,
  },
  scoreBox: {
    width: '100%',
    backgroundColor: '#F8F8FA',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginTop: 22,
  },
  scoreLabel: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  scoreValue: {
    color: COLORS.primary,
    fontSize: 39,
    fontWeight: '900',
    marginTop: 5,
  },
  scorePercentage: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 3,
  },
  encouragement: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 20,
  },
  secondaryButton: {
    minHeight: 49,
    width: '100%',
    borderWidth: 1,
    borderColor: '#F0C8C5',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 11,
  },
  secondaryButtonText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '900',
  },
});
