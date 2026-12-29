
import React, { useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';

import {
  ArrowLeft,
  Clock,
  ChevronLeft,
  ChevronRight,
  Flag,
  Check,
  CircleHelp,
  ListChecks,
} from 'lucide-react-native';

type Question = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

// Beginner questions: 20
const beginnerQuestions: Question[] = [
  { question: 'Which word is a noun?', options: ['Beautiful', 'Teacher', 'Quickly', 'Run'], answer: 1, explanation: 'Teacher is a noun because it names a person.' },
  { question: 'Choose the correct article: ___ apple.', options: ['A', 'An', 'The', 'No article'], answer: 1, explanation: 'We use "an" before a vowel sound.' },
  { question: 'What is the plural of child?', options: ['Childs', 'Childes', 'Children', 'Childrens'], answer: 2, explanation: '"Children" is the irregular plural of child.' },
  { question: 'Choose the correct sentence.', options: ['She go to school.', 'She goes to school.', 'She going school.', 'She gone school.'], answer: 1, explanation: 'With he, she, and it, we usually add -s to the present simple verb.' },
  { question: 'Which word is a pronoun?', options: ['House', 'They', 'Happy', 'Walk'], answer: 1, explanation: '"They" is a pronoun that replaces a noun.' },
  { question: 'What is the past tense of go?', options: ['Goed', 'Going', 'Gone', 'Went'], answer: 3, explanation: '"Went" is the past simple form of go.' },
  { question: 'Choose the correct word: I ___ a student.', options: ['is', 'am', 'are', 'be'], answer: 1, explanation: '"Am" is used with the subject I.' },
  { question: 'Which word is an adjective?', options: ['Slowly', 'Beautiful', 'Sing', 'Table'], answer: 1, explanation: '"Beautiful" describes a noun.' },
  { question: 'Choose the correct plural of book.', options: ['Bookes', 'Bookies', 'Books', 'Book'], answer: 2, explanation: 'We usually add -s to form the plural of book.' },
  { question: 'Which sentence is a question?', options: ['I am happy.', 'Where are you?', 'Close the door.', 'What a day!'], answer: 1, explanation: '"Where are you?" asks a question.' },
  { question: 'Choose the correct form: He ___ football every day.', options: ['play', 'plays', 'playing', 'played'], answer: 1, explanation: 'The present simple takes -s with he.' },
  { question: 'Which word is an adverb?', options: ['Careful', 'Carefully', 'Care', 'Caring'], answer: 1, explanation: '"Carefully" describes how an action is done.' },
  { question: 'Choose the correct preposition: The book is ___ the table.', options: ['on', 'at', 'by', 'from'], answer: 0, explanation: '"On" indicates the book is resting on the table.' },
  { question: 'What is the opposite of hot?', options: ['Warm', 'Cold', 'Dry', 'High'], answer: 1, explanation: '"Cold" is the opposite of hot.' },
  { question: 'Choose the correct form: They ___ playing.', options: ['is', 'am', 'are', 'be'], answer: 2, explanation: '"Are" agrees with the plural subject they.' },
  { question: 'Which is a proper noun?', options: ['City', 'Country', 'Ethiopia', 'School'], answer: 2, explanation: 'Ethiopia is the specific name of a country.' },
  { question: 'Choose the correct past form: She ___ dinner yesterday.', options: ['cook', 'cooks', 'cooked', 'cooking'], answer: 2, explanation: '"Cooked" is the past simple form.' },
  { question: 'Which word is a conjunction?', options: ['And', 'Quickly', 'Under', 'Blue'], answer: 0, explanation: '"And" joins words or groups of words.' },
  { question: 'Choose the correct possessive: This is ___ bag.', options: ['me', 'my', 'I', 'mine is'], answer: 1, explanation: '"My" is a possessive adjective used before a noun.' },
  { question: 'Which sentence is correct?', options: ['They is ready.', 'They are ready.', 'They am ready.', 'They be ready.'], answer: 1, explanation: '"They are" is the correct subject and verb combination.' },
];

// Intermediate questions: 10
const intermediateQuestions: Question[] = [
  { question: 'Choose the correct present perfect sentence.', options: ['I have finished my work.', 'I has finished my work.', 'I have finish my work.', 'I finishing my work.'], answer: 0, explanation: 'Present perfect uses have/has + past participle.' },
  { question: 'If it rains, we ___ at home.', options: ['stayed', 'will stay', 'would stayed', 'staying'], answer: 1, explanation: 'The first conditional uses present simple in the if-clause and will + verb in the main clause.' },
  { question: 'Choose the correct passive sentence.', options: ['The letter wrote by her.', 'The letter was written by her.', 'The letter is write by her.', 'The letter writing by her.'], answer: 1, explanation: 'The past simple passive uses was/were + past participle.' },
  { question: 'She is interested ___ learning English.', options: ['on', 'at', 'in', 'for'], answer: 2, explanation: 'The correct expression is "interested in".' },
  { question: 'Choose the correct reported speech: He said, "I am tired."', options: ['He said that he is tired.', 'He said that he was tired.', 'He said that I was tired.', 'He says he tired.'], answer: 1, explanation: 'In reported speech, am commonly changes to was after a past reporting verb.' },
  { question: 'By the time we arrived, the film ___.', options: ['starts', 'has started', 'had started', 'starting'], answer: 2, explanation: 'Past perfect describes an action completed before another past event.' },
  { question: 'Choose the correct relative pronoun: The woman ___ lives here is a doctor.', options: ['which', 'who', 'where', 'whose'], answer: 1, explanation: '"Who" refers to a person.' },
  { question: 'Neither the teacher nor the students ___ late.', options: ['is', 'was', 'are', 'be'], answer: 2, explanation: 'With neither...nor, the verb commonly agrees with the nearer subject, students.' },
  { question: 'I wish I ___ more free time.', options: ['have', 'had', 'will have', 'having'], answer: 1, explanation: '"Wish" about a present situation commonly takes a past form.' },
  { question: 'Choose the correct comparative form.', options: ['More easier', 'Most easy', 'Easier', 'Easyer'], answer: 2, explanation: '"Easier" is the correct comparative of easy.' },
];

// Advanced questions: 10
const advancedQuestions: Question[] = [
  { question: 'Had I known about the meeting, I ___ attended.', options: ['will have', 'would have', 'would', 'had'], answer: 1, explanation: 'This is an inverted third conditional: Had + subject + past participle, subject + would have + past participle.' },
  { question: 'Choose the grammatically correct sentence.', options: ['No sooner I arrived than it rained.', 'No sooner had I arrived than it rained.', 'No sooner did I arrived than it rained.', 'No sooner I had arrived when it rained.'], answer: 1, explanation: '"No sooner" at the beginning requires inversion and is followed by "than".' },
  { question: 'It is essential that every applicant ___ present.', options: ['is', 'be', 'was', 'being'], answer: 1, explanation: 'The mandative subjunctive uses the base form "be".' },
  { question: 'Choose the correct sentence.', options: ['Despite of the rain, we went out.', 'Despite the rain, we went out.', 'Although the rain, we went out.', 'In spite the rain, we went out.'], answer: 1, explanation: '"Despite" is followed directly by a noun phrase, without "of".' },
  { question: 'The report, along with its attachments, ___ been submitted.', options: ['have', 'are', 'has', 'were'], answer: 2, explanation: 'The main subject is singular: report. The phrase "along with its attachments" does not change the subject.' },
  { question: 'Choose the correct inversion.', options: ['Rarely I have seen such talent.', 'Rarely have I seen such talent.', 'Rarely I saw have such talent.', 'Rarely did I have saw such talent.'], answer: 1, explanation: 'A negative or limiting adverb at the beginning can require auxiliary-subject inversion.' },
  { question: 'Which sentence uses the subjunctive correctly?', options: ['I suggest that he goes.', 'I suggest that he go.', 'I suggest that he going.', 'I suggest that he went tomorrow.'], answer: 1, explanation: 'After "suggest that", formal English can use the base-form subjunctive.' },
  { question: 'Choose the correct participle phrase.', options: ['Having completed the task, she left.', 'Have completed the task, she left.', 'Completed having the task, she left.', 'Having complete the task, she left.'], answer: 0, explanation: '"Having completed" correctly shows that one action finished before another.' },
  { question: 'Which sentence avoids a dangling modifier?', options: ['Walking to school, the rain started.', 'Walking to school, I saw the rain.', 'Walking to school, the bag fell.', 'Walking to school, the road was wet.'], answer: 1, explanation: 'The person walking is clearly identified as "I".' },
  { question: 'Choose the correct mixed conditional.', options: ['If I had studied medicine, I would be a doctor now.', 'If I studied medicine, I would have been a doctor yesterday.', 'If I have studied medicine, I would be a doctor now.', 'If I had study medicine, I am a doctor now.'], answer: 0, explanation: 'A past condition can have a present result in a mixed conditional.' },
];

export default function QuizScreen() {
  const { quizId } = useLocalSearchParams<{ quizId?: string }>();

  const level =
    quizId === 'intermediate' || quizId === 'advanced'
      ? quizId
      : 'beginner';

  const questions = useMemo(() => {
    if (level === 'intermediate') {
      return [...beginnerQuestions, ...intermediateQuestions];
    }

    if (level === 'advanced') {
      return [
        ...beginnerQuestions,
        ...intermediateQuestions,
        ...advancedQuestions,
      ];
    }

    return beginnerQuestions;
  }, [level]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(
    level === 'beginner' ? 20 * 60 : level === 'intermediate' ? 30 * 60 : 40 * 60
  );
  const [submitted, setSubmitted] = useState(false);

  const currentQuestion = questions[currentIndex];
  const selectedAnswer = answers[currentIndex];
  const answeredCount = Object.keys(answers).length;

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, '0')}:${String(
      remainingSeconds
    ).padStart(2, '0')}`;
  };

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft(previous => Math.max(0, previous - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Finish the test, save the result, and open the result screen.
  const finishTest = async () => {
    if (submitted) return;

    setSubmitted(true);

    // Calculate the number of correct answers.
    const correct = questions.filter(
      (question, index) => answers[index] === question.answer
    ).length;

    // Prepare all questions with the student's selected answers.
    const reviewData = JSON.stringify(
      questions.map((question, index) => ({
        ...question,
        selected: answers[index] ?? -1,
      }))
    );

    // Create a record for the Test History screen.
    const testRecord = {
      id: `${Date.now()}`,
      level: String(level),
      score: correct,
      total: questions.length,
      answered: answeredCount,
      date: new Date().toISOString(),
      reviewData,
    };

    // Save the completed test without losing previous records.
    try {
      const savedHistory = await AsyncStorage.getItem(
        '@grammar_test_history'
      );

      const parsedHistory = savedHistory ? JSON.parse(savedHistory) : [];
      const history = Array.isArray(parsedHistory) ? parsedHistory : [];

      await AsyncStorage.setItem(
        '@grammar_test_history',
        JSON.stringify([testRecord, ...history])
      );
    } catch (error) {
      console.error('Unable to save test history:', error);
    }

    // Navigate to the result screen with the review information.
    router.replace({
      pathname: '/quiz/result',
      params: {
        level: String(level),
        score: String(correct),
        total: String(questions.length),
        answered: String(answeredCount),
        reviewData,
      },
    });
  };

  // Submit automatically when time runs out
  useEffect(() => {
    if (secondsLeft === 0 && !submitted) {
      finishTest();
    }
  }, [secondsLeft, submitted]);

  const selectAnswer = (optionIndex: number) => {
    setAnswers(previous => ({
      ...previous,
      [currentIndex]: optionIndex,
    }));
  };

  const goNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(previous => previous + 1);
    }
  };

  const goPrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(previous => previous - 1);
    }
  };

  const confirmFinish = () => {
    Alert.alert(
      'Submit your test?',
      `You answered ${answeredCount} of ${questions.length} questions. Do you want to finish now?`,
      [
        { text: 'Continue Test', style: 'cancel' },
        { text: 'Submit Test', onPress: finishTest },
      ]
    );
  };

  const levelName =
    level.charAt(0).toUpperCase() + level.slice(1);

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Professional exam header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          style={styles.headerButton}
        >
          <ArrowLeft size={23} color="#FFFFFF" />
        </Pressable>

        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Grammar Examination</Text>
          <Text style={styles.headerSubtitle}>{levelName} Level</Text>
        </View>

        <View style={styles.headerButton}>
          <ListChecks size={23} color="#FFFFFF" />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Timer and answered status */}
        <View style={styles.statusRow}>
          <View style={styles.timerCard}>
            <Clock size={19} color={secondsLeft <= 60 ? '#D92D20' : '#C9423B'} />
            <View>
              <Text style={styles.smallLabel}>TIME REMAINING</Text>
              <Text
                style={[
                  styles.timerText,
                  secondsLeft <= 60 && styles.warningTimer,
                ]}
              >
                {formatTime(secondsLeft)}
              </Text>
            </View>
          </View>

          <View style={styles.answeredCard}>
            <Text style={styles.smallLabel}>ANSWERED</Text>
            <Text style={styles.answeredText}>
              {answeredCount}
              <Text style={styles.totalText}> / {questions.length}</Text>
            </Text>
          </View>
        </View>

        {/* Progress */}
        <View style={styles.progressSection}>
          <View style={styles.progressLabels}>
            <Text style={styles.progressTitle}>Test Progress</Text>
            <Text style={styles.progressPercentage}>
              {Math.round(progress)}%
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

        {/* Question navigator */}
        <View style={styles.navigatorCard}>
          <View style={styles.navigatorHeading}>
            <View>
              <Text style={styles.navigatorTitle}>Question Navigator</Text>
              <Text style={styles.navigatorSubtitle}>
                Select a number to move between questions
              </Text>
            </View>
            <CircleHelp size={21} color="#9299A5" />
          </View>

          <View style={styles.numberGrid}>
            {questions.map((_, index) => {
              const isCurrent = currentIndex === index;
              const isAnswered = answers[index] !== undefined;

              return (
                <Pressable
                  key={index}
                  onPress={() => setCurrentIndex(index)}
                  style={[
                    styles.numberButton,
                    isAnswered && styles.numberAnswered,
                    isCurrent && styles.numberCurrent,
                  ]}
                >
                  <Text
                    style={[
                      styles.numberText,
                      isAnswered && styles.numberAnsweredText,
                      isCurrent && styles.numberCurrentText,
                    ]}
                  >
                    {index + 1}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={styles.legendCurrent} />
              <Text style={styles.legendText}>Current</Text>
            </View>

            <View style={styles.legendItem}>
              <View style={styles.legendAnswered} />
              <Text style={styles.legendText}>Answered</Text>
            </View>

            <View style={styles.legendItem}>
              <View style={styles.legendUnanswered} />
              <Text style={styles.legendText}>Unanswered</Text>
            </View>
          </View>
        </View>

        {/* Main question */}
        <View style={styles.questionCard}>
          <View style={styles.questionTop}>
            <View style={styles.questionBadge}>
              <Text style={styles.questionBadgeText}>
                QUESTION {currentIndex + 1}
              </Text>
            </View>

            <Text style={styles.questionCount}>
              {currentIndex + 1} of {questions.length}
            </Text>
          </View>

          <Text style={styles.questionText}>
            {currentQuestion.question}
          </Text>

          <Text style={styles.chooseHint}>
            Select one correct answer
          </Text>

          <View style={styles.optionsContainer}>
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const letter = String.fromCharCode(65 + index);

              return (
                <Pressable
                  key={index}
                  onPress={() => selectAnswer(index)}
                  style={[
                    styles.optionCard,
                    isSelected && styles.optionSelected,
                  ]}
                >
                  <View
                    style={[
                      styles.optionLetter,
                      isSelected && styles.optionLetterSelected,
                    ]}
                  >
                    {isSelected ? (
                      <Check size={17} color="#FFFFFF" />
                    ) : (
                      <Text style={styles.optionLetterText}>
                        {letter}
                      </Text>
                    )}
                  </View>

                  <Text
                    style={[
                      styles.optionText,
                      isSelected && styles.optionTextSelected,
                    ]}
                  >
                    {option}
                  </Text>

                  <View
                    style={[
                      styles.radioOuter,
                      isSelected && styles.radioOuterSelected,
                    ]}
                  >
                    {isSelected && <View style={styles.radioInner} />}
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Question navigation */}
        <View style={styles.navigationRow}>
          <Pressable
            onPress={goPrevious}
            disabled={currentIndex === 0}
            style={[
              styles.previousButton,
              currentIndex === 0 && styles.disabledButton,
            ]}
          >
            <ChevronLeft size={21} color={currentIndex === 0 ? '#AEB4BD' : '#343A43'} />
            <Text
              style={[
                styles.previousText,
                currentIndex === 0 && styles.disabledText,
              ]}
            >
              Previous
            </Text>
          </Pressable>

          {currentIndex < questions.length - 1 ? (
            <Pressable
              onPress={goNext}
              style={styles.nextButton}
            >
              <Text style={styles.nextText}>Next Question</Text>
              <ChevronRight size={20} color="#FFFFFF" />
            </Pressable>
          ) : (
            <Pressable
              onPress={confirmFinish}
              style={styles.finishButton}
            >
              <Flag size={19} color="#FFFFFF" />
              <Text style={styles.nextText}>Finish Test</Text>
            </Pressable>
          )}
        </View>

        {/* Submit area */}
        <Pressable
          onPress={confirmFinish}
          style={styles.submitLink}
        >
          <Flag size={17} color="#C9423B" />
          <Text style={styles.submitLinkText}>Submit test now</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },

  header: {
    height: 65,
    backgroundColor: '#C9423B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 17,
  },

  headerButton: {
    width: 40,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerCenter: {
    alignItems: 'center',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },

  headerSubtitle: {
    color: '#FFE4E1',
    fontSize: 12,
    marginTop: 2,
  },

  scrollContent: {
    width: '100%',
    maxWidth: 850,
    alignSelf: 'center',
    padding: 18,
    paddingBottom: 45,
  },

  statusRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },

  timerCard: {
    flex: 1,
    minHeight: 76,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#F0D9D7',
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },

  answeredCard: {
    flex: 1,
    minHeight: 76,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E8EBF0',
    paddingHorizontal: 15,
    justifyContent: 'center',
  },

  smallLabel: {
    color: '#8A929E',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },

  timerText: {
    color: '#252B35',
    fontSize: 22,
    fontWeight: '900',
    marginTop: 3,
    fontVariant: ['tabular-nums'],
  },

  warningTimer: {
    color: '#D92D20',
  },

  answeredText: {
    fontSize: 22,
    fontWeight: '900',
    color: '#252B35',
    marginTop: 3,
  },

  totalText: {
    fontSize: 15,
    color: '#A0A7B1',
    fontWeight: '600',
  },

  progressSection: {
    marginBottom: 20,
  },

  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 9,
  },

  progressTitle: {
    fontSize: 14,
    color: '#353C47',
    fontWeight: '700',
  },

  progressPercentage: {
    fontSize: 13,
    color: '#C9423B',
    fontWeight: '800',
  },

  progressTrack: {
    height: 8,
    backgroundColor: '#E5E8ED',
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#C9423B',
    borderRadius: 10,
  },

  navigatorCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E9ECF1',
  },

  navigatorHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  navigatorTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#282E38',
  },

  navigatorSubtitle: {
    fontSize: 11,
    color: '#9299A5',
    marginTop: 4,
  },

  numberGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  numberButton: {
    width: 39,
    height: 37,
    borderRadius: 10,
    backgroundColor: '#F2F4F7',
    borderWidth: 1,
    borderColor: '#E7EAF0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  numberAnswered: {
    backgroundColor: '#E8F5EF',
    borderColor: '#B7E2CC',
  },

  numberCurrent: {
    backgroundColor: '#C9423B',
    borderColor: '#C9423B',
  },

  numberText: {
    fontSize: 12,
    color: '#69717D',
    fontWeight: '700',
  },

  numberAnsweredText: {
    color: '#168653',
  },

  numberCurrentText: {
    color: '#FFFFFF',
  },

  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 17,
    marginTop: 16,
    paddingTop: 13,
    borderTopWidth: 1,
    borderTopColor: '#F0F1F4',
  },

  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  legendCurrent: {
    width: 9,
    height: 9,
    borderRadius: 3,
    backgroundColor: '#C9423B',
  },

  legendAnswered: {
    width: 9,
    height: 9,
    borderRadius: 3,
    backgroundColor: '#168653',
  },

  legendUnanswered: {
    width: 9,
    height: 9,
    borderRadius: 3,
    backgroundColor: '#D8DDE5',
  },

  legendText: {
    fontSize: 11,
    color: '#7F8793',
  },

  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E9ECF1',
    marginBottom: 17,
  },

  questionTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 19,
  },

  questionBadge: {
    backgroundColor: '#FFF0EF',
    borderRadius: 8,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },

  questionBadgeText: {
    color: '#C9423B',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.7,
  },

  questionCount: {
    color: '#9299A5',
    fontSize: 12,
    fontWeight: '600',
  },

  questionText: {
    color: '#202630',
    fontSize: 21,
    lineHeight: 31,
    fontWeight: '800',
    marginBottom: 9,
  },

  chooseHint: {
    fontSize: 13,
    color: '#9299A5',
    marginBottom: 20,
  },

  optionsContainer: {
    gap: 11,
  },

  optionCard: {
    minHeight: 59,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: '#E8EBF0',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  optionSelected: {
    borderColor: '#C9423B',
    backgroundColor: '#FFF6F5',
  },

  optionLetter: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#F0F2F5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  optionLetterSelected: {
    backgroundColor: '#C9423B',
  },

  optionLetterText: {
    color: '#68717E',
    fontSize: 13,
    fontWeight: '800',
  },

  optionText: {
    flex: 1,
    color: '#454D59',
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '600',
  },

  optionTextSelected: {
    color: '#A8322C',
    fontWeight: '800',
  },

  radioOuter: {
    width: 19,
    height: 19,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#CDD2DA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  radioOuterSelected: {
    borderColor: '#C9423B',
  },

  radioInner: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#C9423B',
  },

  navigationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },

  previousButton: {
    flex: 1,
    minHeight: 52,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E3E6EC',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },

  previousText: {
    fontSize: 13,
    color: '#343A43',
    fontWeight: '700',
  },

  disabledButton: {
    backgroundColor: '#F0F1F3',
  },

  disabledText: {
    color: '#AEB4BD',
  },

  nextButton: {
    flex: 1.4,
    minHeight: 52,
    backgroundColor: '#C9423B',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },

  finishButton: {
    flex: 1.4,
    minHeight: 52,
    backgroundColor: '#168653',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  nextText: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '800',
  },

  submitLink: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    padding: 15,
    marginTop: 5,
  },

  submitLinkText: {
    color: '#C9423B',
    fontSize: 13,
    fontWeight: '700',
  },
});
