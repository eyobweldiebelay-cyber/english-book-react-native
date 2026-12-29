
import React, { useRef, useState } from 'react';

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
  useWindowDimensions,
  Alert,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

import { safeGoBack } from '../../src/utils/navigation';

import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  RotateCcw,
  XCircle,
  GraduationCap,
  Trophy,
  Target,
  History,
} from 'lucide-react-native';

const HISTORY_KEY = '@grammar_practice_history';

type Question = {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
};

type PracticeCategory = {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  lightColor: string;
  questions: Question[];
};

type PracticeRecord = {
  id: string;
  category: string;
  score: number;
  total: number;
  percentage: number;
  date: string;
};

const categories: PracticeCategory[] = [
  {
    id: 'parts',
    title: 'Parts of Speech',
    description: 'Nouns, verbs, adjectives and more',
    icon: '📚',
    color: '#7957D5',
    lightColor: '#F0EBFF',
    questions: [
      {
        question: 'Which word is a noun?',
        options: ['Beautiful', 'Teacher', 'Quickly', 'Run'],
        answer: 'Teacher',
        explanation: 'A noun names a person, place, thing, or idea. Teacher names a person.',
      },
      {
        question: 'Identify the verb: "She writes a letter."',
        options: ['She', 'Writes', 'A', 'Letter'],
        answer: 'Writes',
        explanation: 'A verb expresses an action. Writes is the action in this sentence.',
      },
      {
        question: 'Which word is an adjective?',
        options: ['Slowly', 'Happiness', 'Beautiful', 'Dance'],
        answer: 'Beautiful',
        explanation: 'An adjective describes a noun.',
      },
      {
        question: 'Which word is an adverb?',
        options: ['Carefully', 'Careful', 'Care', 'Person'],
        answer: 'Carefully',
        explanation: 'An adverb can describe how an action happens.',
      },
      {
        question: 'Which word is a pronoun?',
        options: ['John', 'Book', 'They', 'School'],
        answer: 'They',
        explanation: 'A pronoun replaces a noun. They is a pronoun.',
      },
    ],
  },
  {
    id: 'tenses',
    title: 'Verb Tenses',
    description: 'Present, past and future forms',
    icon: '⏰',
    color: '#E49A32',
    lightColor: '#FFF3DF',
    questions: [
      {
        question: 'Choose the correct sentence.',
        options: [
          'She go to school.',
          'She goes to school.',
          'She going to school.',
          'She gone to school.',
        ],
        answer: 'She goes to school.',
        explanation: 'In the simple present tense, we add -s or -es with he, she, or it.',
      },
      {
        question: 'What is the past form of "eat"?',
        options: ['Eated', 'Eating', 'Ate', 'Eats'],
        answer: 'Ate',
        explanation: 'Ate is the simple past form of the irregular verb eat.',
      },
      {
        question: 'Choose the future tense sentence.',
        options: [
          'I played football.',
          'I play football.',
          'I am playing football.',
          'I will play football.',
        ],
        answer: 'I will play football.',
        explanation: 'Will + base verb is commonly used to form the simple future tense.',
      },
      {
        question: 'Which sentence is in the present continuous tense?',
        options: [
          'He reads.',
          'He read.',
          'He is reading.',
          'He will read.',
        ],
        answer: 'He is reading.',
        explanation: 'Present continuous uses am, is, or are + verb-ing.',
      },
      {
        question: 'Choose the correct past sentence.',
        options: [
          'They visit yesterday.',
          'They visited yesterday.',
          'They visiting yesterday.',
          'They visits yesterday.',
        ],
        answer: 'They visited yesterday.',
        explanation: 'Visited is the past form of visit.',
      },
    ],
  },
  {
    id: 'articles',
    title: 'Articles',
    description: 'Learn how to use a, an and the',
    icon: '📝',
    color: '#279DBB',
    lightColor: '#E5F6FA',
    questions: [
      {
        question: 'Complete: "I saw ___ elephant."',
        options: ['A', 'An', 'The', 'No article'],
        answer: 'An',
        explanation: 'Use an before a vowel sound. Elephant begins with a vowel sound.',
      },
      {
        question: 'Choose the correct sentence.',
        options: [
          'He is a honest man.',
          'He is an honest man.',
          'He is the honest man.',
          'He is honest a man.',
        ],
        answer: 'He is an honest man.',
        explanation: 'Honest begins with a silent h, so its first sound is a vowel sound.',
      },
      {
        question: 'Which article is used for a specific known noun?',
        options: ['A', 'An', 'The', 'None'],
        answer: 'The',
        explanation: 'The is the definite article. It refers to a particular person or thing.',
      },
      {
        question: 'Complete: "She bought ___ book."',
        options: ['A', 'An', 'The always', 'No article'],
        answer: 'A',
        explanation: 'A is used before a singular countable noun beginning with a consonant sound.',
      },
      {
        question: 'Choose the correct phrase.',
        options: ['An university', 'A university', 'The university always', 'A umbrella'],
        answer: 'A university',
        explanation: 'University begins with a /juː/ consonant sound, so we use a.',
      },
    ],
  },
  {
    id: 'prepositions',
    title: 'Prepositions',
    description: 'Understand time, place and direction',
    icon: '📍',
    color: '#27966C',
    lightColor: '#E4F6ED',
    questions: [
      {
        question: 'The book is ___ the table.',
        options: ['At', 'On', 'In', 'By'],
        answer: 'On',
        explanation: 'On is used when something is positioned on a surface.',
      },
      {
        question: 'I wake up ___ 6 o’clock.',
        options: ['In', 'On', 'At', 'From'],
        answer: 'At',
        explanation: 'At is used with specific clock times.',
      },
      {
        question: 'She lives ___ Ethiopia.',
        options: ['At', 'On', 'In', 'By'],
        answer: 'In',
        explanation: 'In is commonly used with countries, cities, and large areas.',
      },
      {
        question: 'We have a meeting ___ Monday.',
        options: ['At', 'In', 'On', 'To'],
        answer: 'On',
        explanation: 'On is used with days of the week and dates.',
      },
      {
        question: 'The cat is hiding ___ the bed.',
        options: ['Under', 'At', 'On', 'Between'],
        answer: 'Under',
        explanation: 'Under means in a position below something.',
      },
    ],
  },
  {
    id: 'sentences',
    title: 'Sentence Structure',
    description: 'Build correct English sentences',
    icon: '✍️',
    color: '#D95365',
    lightColor: '#FFE9ED',
    questions: [
      {
        question: 'Which sentence is grammatically correct?',
        options: [
          'He are a student.',
          'He is a student.',
          'He am a student.',
          'He be a student.',
        ],
        answer: 'He is a student.',
        explanation: 'He is used with the verb is in the present simple form of be.',
      },
      {
        question: 'Which is a question?',
        options: [
          'She is happy.',
          'Open the door.',
          'Are you ready?',
          'What a beautiful day!',
        ],
        answer: 'Are you ready?',
        explanation: 'A question asks for information and usually ends with a question mark.',
      },
      {
        question: 'Choose the correct word order.',
        options: [
          'Football plays he.',
          'He football plays.',
          'He plays football.',
          'Plays football he.',
        ],
        answer: 'He plays football.',
        explanation: 'A basic English statement usually follows Subject + Verb + Object.',
      },
      {
        question: 'Which sentence is negative?',
        options: [
          'I like tea.',
          'I do not like tea.',
          'Do you like tea?',
          'I like tea!',
        ],
        answer: 'I do not like tea.',
        explanation: 'Do not makes this sentence negative.',
      },
      {
        question: 'Choose the correct plural sentence.',
        options: [
          'The boys is playing.',
          'The boys are playing.',
          'The boys am playing.',
          'The boys plays.',
        ],
        answer: 'The boys are playing.',
        explanation: 'The plural subject boys takes are in the present continuous tense.',
      },
    ],
  },
];

export default function GrammarPracticeScreen() {
  const { width } = useWindowDimensions();

  const [selectedCategory, setSelectedCategory] =
    useState<PracticeCategory | null>(null);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // Prevent the same practice session from being saved more than once.
  const savedSessionRef = useRef(false);

  const contentWidth = Math.min(width - 28, 650);

  const resetPractice = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setFinished(false);
    savedSessionRef.current = false;
  };

  const handleBack = () => {
    if (selectedCategory !== null) {
      setSelectedCategory(null);
      resetPractice();
    } else {
      safeGoBack();
    }
  };

  const startCategory = (category: PracticeCategory) => {
    resetPractice();
    setSelectedCategory(category);
  };

  const handleAnswer = (answer: string) => {
    if (selectedAnswer !== null || selectedCategory === null) {
      return;
    }

    setSelectedAnswer(answer);

    if (answer === selectedCategory.questions[currentQuestion].answer) {
      setScore((previousScore) => previousScore + 1);
    }
  };

  // Save the completed session in AsyncStorage.
  const savePracticeResult = async () => {
    if (selectedCategory === null || savedSessionRef.current) {
      return;
    }

    // Set this immediately to prevent duplicate saves from repeated taps.
    savedSessionRef.current = true;

    const total = selectedCategory.questions.length;
    const percentage = Math.round((score / total) * 100);

    const newRecord: PracticeRecord = {
      id: `${Date.now()}`,
      category: selectedCategory.title,
      score,
      total,
      percentage,
      date: new Date().toISOString(),
    };

    try {
      const storedHistory = await AsyncStorage.getItem(HISTORY_KEY);

      let history: PracticeRecord[] = [];

      if (storedHistory) {
        try {
          const parsed = JSON.parse(storedHistory);
          history = Array.isArray(parsed) ? parsed : [];
        } catch {
          history = [];
        }
      }

      history.unshift(newRecord);

      await AsyncStorage.setItem(
        HISTORY_KEY,
        JSON.stringify(history),
      );
    } catch (error) {
      savedSessionRef.current = false;
      console.error('Unable to save practice history:', error);

      Alert.alert(
        'History Not Saved',
        'Your result is displayed, but the practice history could not be saved.',
      );
    }
  };

  const handleNext = async () => {
    if (selectedCategory === null || selectedAnswer === null) {
      return;
    }

    if (currentQuestion < selectedCategory.questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
      setSelectedAnswer(null);
    } else {
      await savePracticeResult();
      setFinished(true);
    }
  };

  const question = selectedCategory?.questions[currentQuestion];

  const isCorrect =
    selectedAnswer !== null &&
    question !== undefined &&
    selectedAnswer === question.answer;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          style={styles.backButton}
          hitSlop={10}
        >
          <ArrowLeft size={24} color="#FFFFFF" />
        </Pressable>

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Grammar Practice</Text>
          <Text style={styles.headerSubtitle}>LEARN BY DOING</Text>
        </View>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={[styles.content, { width: contentWidth }]}>
          {selectedCategory === null ? (
            <>
              <View style={styles.intro}>
                <View style={styles.introIcon}>
                  <GraduationCap size={28} color="#D9433D" />
                </View>

                <Text style={styles.heading}>
                  Choose Your Practice
                </Text>

                <Text style={styles.description}>
                  Select a grammar topic and test your understanding
                  with interactive questions.
                </Text>
              </View>

              <View style={styles.summaryCard}>
                <View style={styles.summaryIcon}>
                  <Target size={23} color="#D9433D" />
                </View>

                <View style={styles.summaryText}>
                  <Text style={styles.summaryTitle}>
                    Improve your grammar
                  </Text>
                  <Text style={styles.summaryDescription}>
                    5 topics • 25 practice questions
                  </Text>
                </View>
              </View>

              {/* Open the saved practice sessions. */}
              <Pressable
                onPress={() => router.push('/grammar/practice-history')}
                style={({ pressed }) => [
                  styles.historyButton,
                  pressed && styles.pressed,
                ]}
              >
                <View style={styles.historyIcon}>
                  <History size={21} color="#D9433D" />
                </View>

                <View style={styles.historyInfo}>
                  <Text style={styles.historyTitle}>
                    Practice History
                  </Text>
                  <Text style={styles.historyDescription}>
                    View your previous practice results
                  </Text>
                </View>

                <ChevronRight size={21} color="#D9433D" />
              </Pressable>

              <Text style={styles.sectionTitle}>
                Practice Categories
              </Text>

              {categories.map((category) => (
                <Pressable
                  key={category.id}
                  onPress={() => startCategory(category)}
                  style={({ pressed }) => [
                    styles.categoryCard,
                    pressed && styles.pressed,
                  ]}
                >
                  <View
                    style={[
                      styles.categoryIcon,
                      { backgroundColor: category.lightColor },
                    ]}
                  >
                    <Text style={styles.categoryEmoji}>
                      {category.icon}
                    </Text>
                  </View>

                  <View style={styles.categoryInfo}>
                    <Text style={styles.categoryTitle}>
                      {category.title}
                    </Text>

                    <Text style={styles.categoryDescription}>
                      {category.description}
                    </Text>

                    <Text style={styles.questionCount}>
                      {category.questions.length} Questions
                    </Text>
                  </View>

                  <View style={styles.categoryArrow}>
                    <ChevronRight
                      size={20}
                      color={category.color}
                    />
                  </View>
                </Pressable>
              ))}
            </>
          ) : finished ? (
            <View style={styles.resultContainer}>
              <View style={styles.resultIcon}>
                <Trophy size={48} color="#E49A32" />
              </View>

              <Text style={styles.resultHeading}>
                Practice Completed!
              </Text>

              <Text style={styles.resultDescription}>
                You have completed {selectedCategory.title}.
              </Text>

              <View style={styles.scoreCard}>
                <Text style={styles.scoreLabel}>YOUR SCORE</Text>

                <Text style={styles.scoreValue}>
                  {score}/{selectedCategory.questions.length}
                </Text>

                <Text style={styles.percentage}>
                  {Math.round(
                    (score / selectedCategory.questions.length) * 100
                  )}% Correct
                </Text>

                <View style={styles.scoreTrack}>
                  <View
                    style={[
                      styles.scoreFill,
                      {
                        width: `${
                          (score / selectedCategory.questions.length) * 100
                        }%`,
                      },
                    ]}
                  />
                </View>
              </View>

              <Text style={styles.resultMessage}>
                {score === selectedCategory.questions.length
                  ? 'Excellent! Perfect work.'
                  : score >= 3
                    ? 'Good job! Keep improving.'
                    : 'Keep practicing. You can do better!'}
              </Text>

              <Pressable
                onPress={resetPractice}
                style={styles.primaryButton}
              >
                <RotateCcw size={18} color="#FFFFFF" />
                <Text style={styles.primaryButtonText}>
                  Practice Again
                </Text>
              </Pressable>

              <Pressable
                onPress={() => router.push('/grammar/practice-history')}
                style={styles.secondaryButton}
              >
                <History size={17} color="#D9433D" />
                <Text style={styles.secondaryButtonText}>
                  View Practice History
                </Text>
              </Pressable>

              <Pressable
                onPress={() => {
                  setSelectedCategory(null);
                  resetPractice();
                }}
                style={styles.secondaryButton}
              >
                <Text style={styles.secondaryButtonText}>
                  Choose Another Topic
                </Text>
              </Pressable>
            </View>
          ) : question !== undefined ? (
            <>
              <View style={styles.quizTop}>
                <Text style={styles.quizCategory}>
                  {selectedCategory.title}
                </Text>

                <Text style={styles.questionNumber}>
                  Question {currentQuestion + 1} of{' '}
                  {selectedCategory.questions.length}
                </Text>
              </View>

              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${
                        ((currentQuestion + 1) /
                          selectedCategory.questions.length) *
                        100
                      }%`,
                    },
                  ]}
                />
              </View>

              <View style={styles.questionCard}>
                <Text style={styles.questionLabel}>
                  QUESTION {currentQuestion + 1}
                </Text>

                <Text style={styles.questionText}>
                  {question.question}
                </Text>
              </View>

              <Text style={styles.optionHeading}>
                Choose the correct answer
              </Text>

              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === option;
                const isAnswer = option === question.answer;

                return (
                  <Pressable
                    key={option}
                    onPress={() => handleAnswer(option)}
                    disabled={selectedAnswer !== null}
                    style={[
                      styles.optionCard,
                      selectedAnswer !== null && isAnswer
                        ? styles.correctOption
                        : isSelected
                          ? styles.wrongOption
                          : null,
                    ]}
                  >
                    <View
                      style={[
                        styles.optionLetter,
                        selectedAnswer !== null && isAnswer
                          ? styles.correctLetter
                          : isSelected
                            ? styles.wrongLetter
                            : null,
                      ]}
                    >
                      <Text
                        style={[
                          styles.optionLetterText,
                          (selectedAnswer !== null && isAnswer) ||
                          isSelected
                            ? styles.selectedLetterText
                            : null,
                        ]}
                      >
                        {String.fromCharCode(65 + index)}
                      </Text>
                    </View>

                    <Text
                      style={[
                        styles.optionText,
                        selectedAnswer !== null && isAnswer
                          ? styles.correctOptionText
                          : isSelected
                            ? styles.wrongOptionText
                            : null,
                      ]}
                    >
                      {option}
                    </Text>

                    {selectedAnswer !== null && isAnswer && (
                      <CheckCircle2 size={21} color="#239B68" />
                    )}

                    {isSelected && !isCorrect && (
                      <XCircle size={21} color="#D9433D" />
                    )}
                  </Pressable>
                );
              })}

              {selectedAnswer !== null && (
                <View
                  style={[
                    styles.feedbackCard,
                    isCorrect
                      ? styles.feedbackCorrect
                      : styles.feedbackWrong,
                  ]}
                >
                  <View style={styles.feedbackHeading}>
                    {isCorrect ? (
                      <CheckCircle2 size={21} color="#239B68" />
                    ) : (
                      <XCircle size={21} color="#D9433D" />
                    )}

                    <Text
                      style={[
                        styles.feedbackTitle,
                        {
                          color: isCorrect ? '#188454' : '#C83D3D',
                        },
                      ]}
                    >
                      {isCorrect ? 'Correct Answer!' : 'Incorrect Answer'}
                    </Text>
                  </View>

                  {!isCorrect && (
                    <Text style={styles.correctAnswerText}>
                      Correct answer: {question.answer}
                    </Text>
                  )}

                  <Text style={styles.explanationText}>
                    {question.explanation}
                  </Text>
                </View>
              )}

              <Pressable
                onPress={handleNext}
                disabled={selectedAnswer === null}
                style={[
                  styles.primaryButton,
                  selectedAnswer === null && styles.disabledButton,
                ]}
              >
                <Text style={styles.primaryButtonText}>
                  {currentQuestion === selectedCategory.questions.length - 1
                    ? 'See My Result'
                    : 'Next Question'}
                </Text>

                <ChevronRight size={19} color="#FFFFFF" />
              </Pressable>

              <Text style={styles.progressNote}>
                Answer the question to continue.
              </Text>
            </>
          ) : null}
        </View>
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
    height: 72,
    backgroundColor: '#D9433D',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 17,
    elevation: 4,
  },

  backButton: {
    width: 42,
    height: 45,
    justifyContent: 'center',
  },

  headerTitleContainer: {
    flex: 1,
    alignItems: 'center',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },

  headerSubtitle: {
    color: '#FFE1DF',
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 1.8,
    marginTop: 3,
  },

  headerRight: {
    width: 42,
  },

  scrollContent: {
    alignItems: 'center',
    paddingTop: 22,
    paddingBottom: 35,
  },

  content: {
    alignSelf: 'center',
  },

  intro: {
    alignItems: 'center',
    marginBottom: 20,
  },

  introIcon: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: '#FFE9E7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  heading: {
    fontSize: 21,
    fontWeight: '800',
    color: '#25283A',
    textAlign: 'center',
  },

  description: {
    fontSize: 12,
    lineHeight: 19,
    color: '#85899A',
    textAlign: 'center',
    marginTop: 7,
    maxWidth: 330,
  },

  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0EDEF',
  },

  summaryIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#FFF0EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  summaryText: {
    marginLeft: 12,
    flex: 1,
  },

  summaryTitle: {
    color: '#292D3C',
    fontSize: 14,
    fontWeight: '800',
  },

  summaryDescription: {
    color: '#85899A',
    fontSize: 11,
    marginTop: 4,
  },

  historyButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#F1D5D3',
    minHeight: 70,
  },

  historyIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#FFF0EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  historyInfo: {
    flex: 1,
    marginLeft: 12,
  },

  historyTitle: {
    fontSize: 14,
    color: '#292D3C',
    fontWeight: '800',
  },

  historyDescription: {
    fontSize: 11,
    color: '#85899A',
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 16,
    color: '#292D3C',
    fontWeight: '800',
    marginBottom: 12,
  },

  categoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 11,
    borderWidth: 1,
    borderColor: '#EEEFF3',
    minHeight: 86,
  },

  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },

  categoryIcon: {
    width: 53,
    height: 53,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  categoryEmoji: {
    fontSize: 25,
  },

  categoryInfo: {
    flex: 1,
    marginLeft: 13,
  },

  categoryTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#292D3C',
  },

  categoryDescription: {
    fontSize: 10,
    color: '#85899A',
    marginTop: 4,
  },

  questionCount: {
    fontSize: 10,
    fontWeight: '700',
    color: '#D9433D',
    marginTop: 6,
  },

  categoryArrow: {
    width: 31,
    height: 31,
    borderRadius: 11,
    backgroundColor: '#F7F7FA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  quizTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },

  quizCategory: {
    fontSize: 15,
    color: '#292D3C',
    fontWeight: '800',
  },

  questionNumber: {
    fontSize: 11,
    color: '#85899A',
    fontWeight: '600',
  },

  progressTrack: {
    height: 7,
    backgroundColor: '#E9EAF0',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 22,
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#D9433D',
    borderRadius: 10,
  },

  questionCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#EEEFF3',
    marginBottom: 22,
  },

  questionLabel: {
    color: '#D9433D',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 12,
  },

  questionText: {
    fontSize: 19,
    fontWeight: '800',
    color: '#292D3C',
    lineHeight: 28,
  },

  optionHeading: {
    fontSize: 13,
    fontWeight: '800',
    color: '#292D3C',
    marginBottom: 11,
  },

  optionCard: {
    minHeight: 57,
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E9EAF0',
    marginBottom: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  optionText: {
    color: '#424657',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
    marginLeft: 11,
  },

  optionLetter: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#F1F2F6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  optionLetterText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#777D8F',
  },

  correctOption: {
    backgroundColor: '#EAF8F0',
    borderColor: '#239B68',
  },

  correctOptionText: {
    color: '#188454',
    fontWeight: '800',
  },

  wrongOption: {
    backgroundColor: '#FFF0EF',
    borderColor: '#D9433D',
  },

  wrongOptionText: {
    color: '#C83D3D',
    fontWeight: '800',
  },

  correctLetter: {
    backgroundColor: '#239B68',
  },

  wrongLetter: {
    backgroundColor: '#D9433D',
  },

  selectedLetterText: {
    color: '#FFFFFF',
  },

  feedbackCard: {
    padding: 15,
    borderRadius: 14,
    marginTop: 8,
    marginBottom: 17,
    borderWidth: 1,
  },

  feedbackCorrect: {
    backgroundColor: '#EAF8F0',
    borderColor: '#C7EBD8',
  },

  feedbackWrong: {
    backgroundColor: '#FFF0EF',
    borderColor: '#F5D0CE',
  },

  feedbackHeading: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  feedbackTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginLeft: 8,
  },

  correctAnswerText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#C83D3D',
    marginTop: 10,
  },

  explanationText: {
    fontSize: 12,
    lineHeight: 19,
    color: '#555B6B',
    marginTop: 9,
  },

  primaryButton: {
    minHeight: 52,
    backgroundColor: '#D9433D',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 9,
    marginTop: 10,
    paddingHorizontal: 15,
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },

  disabledButton: {
    backgroundColor: '#C9C9D0',
  },

  progressNote: {
    textAlign: 'center',
    fontSize: 10,
    color: '#9296A4',
    marginTop: 12,
  },

  resultContainer: {
    alignItems: 'center',
    paddingTop: 35,
  },

  resultIcon: {
    width: 90,
    height: 90,
    borderRadius: 30,
    backgroundColor: '#FFF2DC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  resultHeading: {
    fontSize: 22,
    color: '#292D3C',
    fontWeight: '900',
  },

  resultDescription: {
    color: '#85899A',
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },

  scoreCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 23,
    alignItems: 'center',
    marginTop: 25,
    borderWidth: 1,
    borderColor: '#EEEFF3',
  },

  scoreLabel: {
    fontSize: 10,
    color: '#9296A4',
    fontWeight: '800',
    letterSpacing: 1.5,
  },

  scoreValue: {
    fontSize: 48,
    fontWeight: '900',
    color: '#D9433D',
    marginTop: 8,
  },

  percentage: {
    color: '#27966C',
    fontSize: 14,
    fontWeight: '800',
    marginTop: 3,
  },

  scoreTrack: {
    width: '100%',
    height: 9,
    borderRadius: 10,
    backgroundColor: '#E9EAF0',
    overflow: 'hidden',
    marginTop: 22,
  },

  scoreFill: {
    height: '100%',
    backgroundColor: '#27966C',
    borderRadius: 10,
  },

  resultMessage: {
    color: '#555B6B',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 22,
    marginBottom: 12,
  },

  secondaryButton: {
    minHeight: 49,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D9433D',
    backgroundColor: '#FFFFFF',
    marginTop: 12,
  },

  secondaryButtonText: {
    color: '#D9433D',
    fontSize: 13,
    fontWeight: '800',
  },
});
