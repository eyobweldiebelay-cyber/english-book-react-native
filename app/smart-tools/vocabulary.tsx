
import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { router } from 'expo-router';
import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  Plane,
  BriefcaseBusiness,
  Heart,
  Sun,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  Sparkles,
  Target,
  ChevronRight,
  Lightbulb,
} from 'lucide-react-native';

const COLORS = {
  primary: '#D9433D',
  red: '#D9433D',
  background: '#F4F6FA',
  dark: '#202939',
  muted: '#7B8494',
  green: '#159B72',
  blue: '#2878D0',
  purple: '#7955C9',
  orange: '#D98A25',
};

type Word = {
  word: string;
  pronunciation: string;
  meaning: string;
  example: string;
  category: string;
  color: string;
  lightColor: string;
};

const CATEGORIES = [
  { id: 'All', label: 'All Words', icon: BookOpen, color: COLORS.blue },
  { id: 'Daily Life', label: 'Daily Life', icon: Sun, color: COLORS.orange },
  { id: 'Education', label: 'Education', icon: GraduationCap, color: COLORS.purple },
  { id: 'Travel', label: 'Travel', icon: Plane, color: COLORS.green },
  { id: 'Work', label: 'Work', icon: BriefcaseBusiness, color: COLORS.blue },
  { id: 'Emotions', label: 'Emotions', icon: Heart, color: COLORS.red },
];

const WORDS: Word[] = [
  { word: 'Beautiful', pronunciation: '/ˈbjuːtɪfəl/', meaning: 'Having an attractive or pleasing appearance.', example: 'The garden is very beautiful.', category: 'Daily Life', color: COLORS.orange, lightColor: '#FFF4DF' },
  { word: 'Improve', pronunciation: '/ɪmˈpruːv/', meaning: 'To become better or make something better.', example: 'I want to improve my English.', category: 'Daily Life', color: COLORS.orange, lightColor: '#FFF4DF' },
  { word: 'Confident', pronunciation: '/ˈkɒnfɪdənt/', meaning: 'Feeling sure about your abilities.', example: 'She is confident when speaking English.', category: 'Daily Life', color: COLORS.orange, lightColor: '#FFF4DF' },
  { word: 'Knowledge', pronunciation: '/ˈnɒlɪdʒ/', meaning: 'Information and understanding gained through learning.', example: 'Reading books increases our knowledge.', category: 'Education', color: COLORS.purple, lightColor: '#F1EBFF' },
  { word: 'Assignment', pronunciation: '/əˈsaɪnmənt/', meaning: 'A task given to a student to complete.', example: 'I finished my English assignment.', category: 'Education', color: COLORS.purple, lightColor: '#F1EBFF' },
  { word: 'Understand', pronunciation: '/ˌʌndəˈstænd/', meaning: 'To know the meaning of something.', example: 'I understand the lesson now.', category: 'Education', color: COLORS.purple, lightColor: '#F1EBFF' },
  { word: 'Journey', pronunciation: '/ˈdʒɜːni/', meaning: 'The act of travelling from one place to another.', example: 'Our journey to Addis Ababa was exciting.', category: 'Travel', color: COLORS.green, lightColor: '#E6F7F0' },
  { word: 'Destination', pronunciation: '/ˌdestɪˈneɪʃən/', meaning: 'The place where someone is going.', example: 'London is our final destination.', category: 'Travel', color: COLORS.green, lightColor: '#E6F7F0' },
  { word: 'Explore', pronunciation: '/ɪkˈsplɔːr/', meaning: 'To travel around or learn about something.', example: 'We want to explore new places.', category: 'Travel', color: COLORS.green, lightColor: '#E6F7F0' },
  { word: 'Colleague', pronunciation: '/ˈkɒliːɡ/', meaning: 'A person you work with.', example: 'My colleague helped me with the project.', category: 'Work', color: COLORS.blue, lightColor: '#E8F2FF' },
  { word: 'Responsible', pronunciation: '/rɪˈspɒnsəbəl/', meaning: 'Having a duty to take care of something.', example: 'She is responsible for the project.', category: 'Work', color: COLORS.blue, lightColor: '#E8F2FF' },
  { word: 'Achievement', pronunciation: '/əˈtʃiːvmənt/', meaning: 'Something successfully completed through effort.', example: 'Passing the exam was a great achievement.', category: 'Work', color: COLORS.blue, lightColor: '#E8F2FF' },
  { word: 'Excited', pronunciation: '/ˈɪksaɪtɪd/', meaning: 'Very happy and enthusiastic about something.', example: 'I am excited about my new course.', category: 'Emotions', color: COLORS.red, lightColor: '#FCEAEA' },
  { word: 'Nervous', pronunciation: '/ˈnɜːvəs/', meaning: 'Worried or afraid about something.', example: 'He feels nervous before an exam.', category: 'Emotions', color: COLORS.red, lightColor: '#FCEAEA' },
  { word: 'Grateful', pronunciation: '/ˈɡreɪtfəl/', meaning: 'Feeling thankful for something.', example: 'I am grateful for your help.', category: 'Emotions', color: COLORS.red, lightColor: '#FCEAEA' },
];

const QUIZ = [
  {
    question: 'What does "Improve" mean?',
    options: ['To become better', 'To travel somewhere', 'To feel worried', 'To forget something'],
    answer: 'To become better',
    explanation: 'Improve means to make something better or become better.',
  },
  {
    question: 'What is a "Destination"?',
    options: ['A person at work', 'The place where someone is going', 'A school assignment', 'A feeling of happiness'],
    answer: 'The place where someone is going',
    explanation: 'A destination is the place you are travelling to.',
  },
  {
    question: 'What does "Colleague" mean?',
    options: ['A teacher', 'A traveller', 'A person you work with', 'A family member'],
    answer: 'A person you work with',
    explanation: 'A colleague is someone who works with you.',
  },
  {
    question: 'Which word means "feeling thankful"?',
    options: ['Nervous', 'Grateful', 'Confident', 'Beautiful'],
    answer: 'Grateful',
    explanation: 'Grateful means feeling thankful or appreciative.',
  },
  {
    question: 'What does "Knowledge" mean?',
    options: ['Information and understanding', 'A long journey', 'A difficult feeling', 'A workplace'],
    answer: 'Information and understanding',
    explanation: 'Knowledge is what you learn and understand.',
  },
];

export default function VocabularyBuilderScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [revealedWords, setRevealedWords] = useState<string[]>([]);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const filteredWords = useMemo(
    () => selectedCategory === 'All'
      ? WORDS
      : WORDS.filter((word) => word.category === selectedCategory),
    [selectedCategory]
  );

  const currentQuestion = QUIZ[quizIndex];

  const toggleWord = (word: string) => {
    setRevealedWords((previous) =>
      previous.includes(word)
        ? previous.filter((item) => item !== word)
        : [...previous, word]
    );
  };

  const startQuiz = () => {
    setShowQuiz(true);
    setQuizIndex(0);
    setSelectedAnswer('');
    setShowFeedback(false);
    setScore(0);
    setQuizFinished(false);
  };

  const checkAnswer = () => {
    if (!selectedAnswer) return;
    if (selectedAnswer === currentQuestion.answer) {
      setScore((previous) => previous + 1);
    }
    setShowFeedback(true);
  };

  const nextQuestion = () => {
    if (quizIndex < QUIZ.length - 1) {
      setQuizIndex((previous) => previous + 1);
      setSelectedAnswer('');
      setShowFeedback(false);
    } else {
      setQuizFinished(true);
    }
  };

  const closeQuiz = () => {
    setShowQuiz(false);
    setQuizFinished(false);
    setQuizIndex(0);
    setSelectedAnswer('');
    setShowFeedback(false);
  };

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/smart-tools');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable onPress={goBack} style={styles.backButton}>
          <ArrowLeft size={23} color="#FFFFFF" />
        </Pressable>
        <Text style={styles.headerTitle}>Vocabulary Builder</Text>
        <View style={styles.headerSpace} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.container}>
          {!showQuiz ? (
            <>
              <View style={styles.heroCard}>
                <View style={styles.heroTop}>
                  <View style={styles.heroIcon}>
                    <BookOpen size={29} color="#FFFFFF" />
                  </View>
                  <View style={styles.levelBadge}>
                    <Sparkles size={13} color="#FFE5A6" />
                    <Text style={styles.levelText}>WORD POWER</Text>
                  </View>
                </View>

                <Text style={styles.heroTitle}>Build Your Vocabulary</Text>
                <Text style={styles.heroDescription}>
                  Learn useful English words, understand their meanings,
                  and use them in everyday conversations.
                </Text>

                <View style={styles.heroStats}>
                  <View style={styles.heroStat}>
                    <Text style={styles.heroStatNumber}>{WORDS.length}</Text>
                    <Text style={styles.heroStatLabel}>Words</Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.heroStat}>
                    <Text style={styles.heroStatNumber}>{CATEGORIES.length - 1}</Text>
                    <Text style={styles.heroStatLabel}>Categories</Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.heroStat}>
                    <Text style={styles.heroStatNumber}>5</Text>
                    <Text style={styles.heroStatLabel}>Quiz Questions</Text>
                  </View>
                </View>
              </View>

              <View style={styles.instructionCard}>
                <View style={styles.instructionIcon}>
                  <Lightbulb size={21} color="#D18A20" />
                </View>
                <View style={styles.instructionContent}>
                  <Text style={styles.instructionTitle}>How to learn</Text>
                  <Text style={styles.instructionText}>
                    1. Choose a vocabulary category.
                    {'\n'}2. Tap a word card to reveal its meaning.
                    {'\n'}3. Read the example sentence.
                    {'\n'}4. Take the quiz to test yourself.
                  </Text>
                </View>
              </View>

              <View style={styles.sectionHeading}>
                <View>
                  <Text style={styles.sectionTitle}>Choose a Category</Text>
                  <Text style={styles.sectionSubtitle}>Select a topic to explore words.</Text>
                </View>
                <Target size={23} color={COLORS.primary} />
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoryList}
              >
                {CATEGORIES.map((category) => {
                  const Icon = category.icon;
                  const active = selectedCategory === category.id;
                  return (
                    <Pressable
                      key={category.id}
                      onPress={() => setSelectedCategory(category.id)}
                      style={[
                        styles.categoryButton,
                        active && {
                          backgroundColor: category.color,
                          borderColor: category.color,
                        },
                      ]}
                    >
                      <Icon size={17} color={active ? '#FFFFFF' : category.color} />
                      <Text style={[styles.categoryText, active && styles.categoryTextActive]}>
                        {category.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>

              <View style={styles.wordHeading}>
                <View>
                  <Text style={styles.sectionTitle}>
                    {selectedCategory === 'All' ? 'Explore Vocabulary' : `${selectedCategory} Vocabulary`}
                  </Text>
                  <Text style={styles.sectionSubtitle}>Tap any word to learn more.</Text>
                </View>
                <View style={styles.wordCountBadge}>
                  <Text style={styles.wordCountText}>{filteredWords.length} words</Text>
                </View>
              </View>

              {filteredWords.map((item, index) => {
                const isRevealed = revealedWords.includes(item.word);
                return (
                  <Pressable
                    key={item.word}
                    onPress={() => toggleWord(item.word)}
                    style={({ pressed }) => [styles.wordCard, pressed && styles.cardPressed]}
                  >
                    <View style={[styles.wordNumber, { backgroundColor: item.lightColor }]}>
                      <Text style={{ color: item.color, fontWeight: '900' }}>
                        {String(index + 1).padStart(2, '0')}
                      </Text>
                    </View>

                    <View style={styles.wordContent}>
                      <View style={styles.wordTop}>
                        <Text style={styles.wordTitle}>{item.word}</Text>
                        <View style={[styles.categoryTag, { backgroundColor: item.lightColor }]}>
                          <Text style={[styles.categoryTagText, { color: item.color }]}>
                            {item.category}
                          </Text>
                        </View>
                      </View>

                      <Text style={styles.pronunciation}>{item.pronunciation}</Text>

                      {isRevealed && (
                        <View style={styles.wordDetails}>
                          <View style={styles.detailDivider} />
                          <Text style={styles.meaningLabel}>MEANING</Text>
                          <Text style={styles.meaningText}>{item.meaning}</Text>
                          <Text style={styles.exampleLabel}>EXAMPLE SENTENCE</Text>
                          <Text style={styles.exampleText}>"{item.example}"</Text>
                        </View>
                      )}

                      <View style={styles.tapHint}>
                        {isRevealed
                          ? <EyeOff size={15} color={item.color} />
                          : <Eye size={15} color={item.color} />}
                        <Text style={[styles.tapHintText, { color: item.color }]}>
                          {isRevealed ? 'Hide details' : 'Tap to reveal meaning'}
                        </Text>
                      </View>
                    </View>
                    <ChevronRight size={19} color="#A7AFBC" />
                  </Pressable>
                );
              })}

              <View style={styles.quizCard}>
                <View style={styles.quizIcon}>
                  <Trophy size={28} color="#FFFFFF" />
                </View>
                <View style={styles.quizContent}>
                  <Text style={styles.quizTitle}>Test Your Vocabulary</Text>
                  <Text style={styles.quizDescription}>
                    Answer five questions and check how much you have learned.
                  </Text>
                  <Pressable onPress={startQuiz} style={styles.startQuizButton}>
                    <Text style={styles.startQuizText}>Start Vocabulary Quiz</Text>
                    <ChevronRight size={18} color="#FFFFFF" />
                  </Pressable>
                </View>
              </View>

              <View style={styles.tipCard}>
                <Lightbulb size={22} color="#D18A20" />
                <View style={styles.tipContent}>
                  <Text style={styles.tipTitle}>Daily Learning Tip</Text>
                  <Text style={styles.tipText}>
                    Learn five new English words every day. Write your own
                    sentences using each word to remember it longer.
                  </Text>
                </View>
              </View>
            </>
          ) : (
            <>
              <View style={styles.quizHeaderCard}>
                <View style={styles.quizHeaderIcon}>
                  <GraduationCap size={28} color="#FFFFFF" />
                </View>
                <Text style={styles.quizHeaderTitle}>Vocabulary Practice</Text>
                <Text style={styles.quizHeaderDescription}>
                  Choose the correct answer for each question.
                </Text>
              </View>

              {quizFinished ? (
                <View style={styles.finalResultCard}>
                  <View style={styles.trophyCircle}>
                    <Trophy size={42} color={COLORS.orange} />
                  </View>
                  <Text style={styles.finalTitle}>Quiz Completed!</Text>
                  <Text style={styles.finalScore}>{score} / {QUIZ.length}</Text>
                  <Text style={styles.finalDescription}>
                    {score === QUIZ.length
                      ? 'Excellent! You answered every question correctly.'
                      : score >= 3
                        ? 'Good work! Keep practicing to improve your vocabulary.'
                        : 'Keep learning! Review the words and try again.'}
                  </Text>
                  <View style={styles.scoreTrack}>
                    <View style={[styles.scoreFill, { width: `${(score / QUIZ.length) * 100}%` }]} />
                  </View>
                  <Pressable onPress={startQuiz} style={styles.retryButton}>
                    <RotateCcw size={18} color="#FFFFFF" />
                    <Text style={styles.retryText}>Try Again</Text>
                  </Pressable>
                  <Pressable onPress={closeQuiz} style={styles.backToWordsButton}>
                    <Text style={styles.backToWordsText}>Back to Vocabulary</Text>
                  </Pressable>
                </View>
              ) : (
                <>
                  <View style={styles.progressCard}>
                    <View style={styles.progressTop}>
                      <Text style={styles.progressLabel}>
                        QUESTION {quizIndex + 1} OF {QUIZ.length}
                      </Text>
                      <Text style={styles.progressScore}>Score: {score}</Text>
                    </View>
                    <View style={styles.progressTrack}>
                      <View style={[styles.progressFill, { width: `${((quizIndex + 1) / QUIZ.length) * 100}%` }]} />
                    </View>
                  </View>

                  <View style={styles.questionCard}>
                    <Text style={styles.questionNumber}>QUESTION {quizIndex + 1}</Text>
                    <Text style={styles.questionText}>{currentQuestion.question}</Text>
                    <Text style={styles.selectHint}>Select one correct answer below.</Text>

                    {currentQuestion.options.map((option, index) => {
                      const isSelected = selectedAnswer === option;
                      const isCorrect = option === currentQuestion.answer;

                      // Explicit types fix the optionTextStyle TypeScript error.
                      let optionStyle: ViewStyle = styles.optionButton;
                      let optionTextStyle: TextStyle = styles.optionText;

                      if (showFeedback && isCorrect) {
                        optionStyle = styles.correctOption;
                        optionTextStyle = styles.correctOptionText;
                      } else if (showFeedback && isSelected && !isCorrect) {
                        optionStyle = styles.wrongOption;
                        optionTextStyle = styles.wrongOptionText;
                      } else if (isSelected) {
                        optionStyle = styles.selectedOption;
                        optionTextStyle = styles.selectedOptionText;
                      }

                      return (
                        <Pressable
                          key={option}
                          disabled={showFeedback}
                          onPress={() => setSelectedAnswer(option)}
                          style={optionStyle}
                        >
                          <View style={styles.optionLetter}>
                            <Text style={styles.optionLetterText}>
                              {String.fromCharCode(65 + index)}
                            </Text>
                          </View>
                          <Text style={optionTextStyle}>{option}</Text>

                          {showFeedback && isCorrect && (
                            <CheckCircle2 size={21} color={COLORS.green} />
                          )}
                          {showFeedback && isSelected && !isCorrect && (
                            <XCircle size={21} color={COLORS.red} />
                          )}
                        </Pressable>
                      );
                    })}

                    {showFeedback && (
                      <View style={[
                        styles.feedbackCard,
                        {
                          backgroundColor:
                            selectedAnswer === currentQuestion.answer
                              ? '#E6F7F0'
                              : '#FCEAEA',
                        },
                      ]}>
                        <Text style={[
                          styles.feedbackTitle,
                          {
                            color:
                              selectedAnswer === currentQuestion.answer
                                ? COLORS.green
                                : COLORS.red,
                          },
                        ]}>
                          {selectedAnswer === currentQuestion.answer
                            ? 'Correct Answer!'
                            : 'Not Quite!'}
                        </Text>
                        <Text style={styles.feedbackDescription}>
                          {currentQuestion.explanation}
                        </Text>
                      </View>
                    )}

                    {!showFeedback ? (
                      <Pressable
                        disabled={!selectedAnswer}
                        onPress={checkAnswer}
                        style={[
                          styles.checkAnswerButton,
                          !selectedAnswer && styles.disabledButton,
                        ]}
                      >
                        <CheckCircle2 size={19} color="#FFFFFF" />
                        <Text style={styles.checkAnswerText}>Check Answer</Text>
                      </Pressable>
                    ) : (
                      <Pressable onPress={nextQuestion} style={styles.checkAnswerButton}>
                        <Text style={styles.checkAnswerText}>
                          {quizIndex === QUIZ.length - 1 ? 'See My Result' : 'Next Question'}
                        </Text>
                        <ChevronRight size={19} color="#FFFFFF" />
                      </Pressable>
                    )}
                  </View>
                </>
              )}

              <Pressable onPress={closeQuiz} style={styles.exitQuizButton}>
                <ArrowLeft size={17} color={COLORS.primary} />
                <Text style={styles.exitQuizText}>Back to Vocabulary</Text>
              </Pressable>
            </>
          )}

          <Text style={styles.footerText}>
            Learn a little every day. Improve your English every day.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  header: {
    height: 58, backgroundColor: COLORS.primary, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16,
  },
  backButton: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, color: '#FFFFFF', fontSize: 18, fontWeight: '900', textAlign: 'center' },
  headerSpace: { width: 38 },
  scrollContent: { paddingBottom: 35 },
  container: { width: '100%', maxWidth: 750, alignSelf: 'center', padding: 18 },

  heroCard: { backgroundColor: '#263B78', borderRadius: 22, padding: 21, marginBottom: 17 },
  heroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 19 },
  heroIcon: { width: 55, height: 55, borderRadius: 17, backgroundColor: 'rgba(255,255,255,0.16)', alignItems: 'center', justifyContent: 'center' },
  levelBadge: { backgroundColor: 'rgba(255,255,255,0.13)', borderRadius: 20, paddingHorizontal: 11, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', gap: 6 },
  levelText: { color: '#FFFFFF', fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  heroTitle: { color: '#FFFFFF', fontSize: 25, fontWeight: '900' },
  heroDescription: { color: '#E0E8FF', fontSize: 14, lineHeight: 23, marginTop: 9 },
  heroStats: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', backgroundColor: 'rgba(255,255,255,0.10)', borderRadius: 15, paddingVertical: 14, marginTop: 21 },
  heroStat: { alignItems: 'center', flex: 1 },
  heroStatNumber: { color: '#FFFFFF', fontSize: 21, fontWeight: '900' },
  heroStatLabel: { color: '#DCE5FF', fontSize: 11, fontWeight: '700', marginTop: 4 },
  statDivider: { width: 1, height: 33, backgroundColor: 'rgba(255,255,255,0.22)' },

  instructionCard: { flexDirection: 'row', backgroundColor: '#FFF8E9', borderWidth: 1, borderColor: '#F5E9CF', borderRadius: 17, padding: 15, marginBottom: 25 },
  instructionIcon: { width: 42, height: 42, borderRadius: 13, backgroundColor: '#FFEDC9', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  instructionContent: { flex: 1 },
  instructionTitle: { color: '#94651B', fontSize: 15, fontWeight: '900', marginBottom: 7 },
  instructionText: { color: '#806B4A', fontSize: 13, lineHeight: 23 },

  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 },
  sectionTitle: { color: COLORS.dark, fontSize: 19, fontWeight: '900' },
  sectionSubtitle: { color: COLORS.muted, fontSize: 12, marginTop: 5 },
  categoryList: { gap: 9, paddingBottom: 8 },
  categoryButton: { flexDirection: 'row', alignItems: 'center', gap: 7, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E7EAF0', borderRadius: 13, paddingHorizontal: 13, paddingVertical: 11 },
  categoryText: { color: COLORS.dark, fontSize: 12, fontWeight: '800' },
  categoryTextActive: { color: '#FFFFFF' },

  wordHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 21, marginBottom: 13, gap: 8 },
  wordCountBadge: { backgroundColor: '#E8F2FF', paddingHorizontal: 10, paddingVertical: 7, borderRadius: 9 },
  wordCountText: { color: COLORS.blue, fontSize: 11, fontWeight: '900' },
  wordCard: { backgroundColor: '#FFFFFF', borderRadius: 17, padding: 15, flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12, borderWidth: 1, borderColor: '#E9ECF2', elevation: 2, shadowColor: '#202939', shadowOpacity: 0.04, shadowRadius: 5, shadowOffset: { width: 0, height: 2 } },
  cardPressed: { opacity: 0.85 },
  wordNumber: { width: 39, height: 39, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  wordContent: { flex: 1 },
  wordTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 7 },
  wordTitle: { color: COLORS.dark, fontSize: 19, fontWeight: '900' },
  categoryTag: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: 7 },
  categoryTagText: { fontSize: 10, fontWeight: '900' },
  pronunciation: { color: COLORS.muted, fontSize: 12, marginTop: 5, fontStyle: 'italic' },
  wordDetails: { marginTop: 12 },
  detailDivider: { height: 1, backgroundColor: '#EDF0F4', marginBottom: 13 },
  meaningLabel: { color: COLORS.blue, fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  meaningText: { color: COLORS.dark, fontSize: 15, fontWeight: '600', lineHeight: 23, marginTop: 5 },
  exampleLabel: { color: COLORS.green, fontSize: 10, fontWeight: '900', letterSpacing: 1, marginTop: 14 },
  exampleText: { color: '#4F5C6E', fontSize: 14, fontStyle: 'italic', lineHeight: 22, marginTop: 5 },
  tapHint: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 12 },
  tapHintText: { fontSize: 11, fontWeight: '900' },

  quizCard: { backgroundColor: '#263B78', borderRadius: 20, padding: 18, flexDirection: 'row', alignItems: 'flex-start', marginTop: 13 },
  quizIcon: { width: 49, height: 49, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.16)', alignItems: 'center', justifyContent: 'center', marginRight: 13 },
  quizContent: { flex: 1 },
  quizTitle: { color: '#FFFFFF', fontSize: 17, fontWeight: '900' },
  quizDescription: { color: '#E0E8FF', fontSize: 12, lineHeight: 20, marginTop: 6 },
  startQuizButton: { backgroundColor: COLORS.primary, borderRadius: 11, paddingHorizontal: 13, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start', gap: 7, marginTop: 13 },
  startQuizText: { color: '#FFFFFF', fontSize: 12, fontWeight: '900' },
  tipCard: { backgroundColor: '#FFF8E9', borderRadius: 16, borderWidth: 1, borderColor: '#F5E9CF', padding: 15, flexDirection: 'row', alignItems: 'flex-start', gap: 11, marginTop: 18 },
  tipContent: { flex: 1 },
  tipTitle: { color: '#94651B', fontSize: 14, fontWeight: '900' },
  tipText: { color: '#806B4A', fontSize: 13, lineHeight: 21, marginTop: 5 },

  quizHeaderCard: { backgroundColor: '#263B78', borderRadius: 20, padding: 21, alignItems: 'center', marginBottom: 18 },
  quizHeaderIcon: { width: 58, height: 58, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.16)', alignItems: 'center', justifyContent: 'center', marginBottom: 13 },
  quizHeaderTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '900' },
  quizHeaderDescription: { color: '#E0E8FF', fontSize: 13, textAlign: 'center', lineHeight: 21, marginTop: 7 },
  progressCard: { backgroundColor: '#FFFFFF', padding: 16, borderRadius: 16, marginBottom: 15, borderWidth: 1, borderColor: '#E9ECF2' },
  progressTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 11 },
  progressLabel: { color: COLORS.blue, fontSize: 11, fontWeight: '900', letterSpacing: 1 },
  progressScore: { color: COLORS.green, fontSize: 12, fontWeight: '900' },
  progressTrack: { height: 8, backgroundColor: '#E9EDF3', borderRadius: 10, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 10 },

  questionCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 18, borderWidth: 1, borderColor: '#E9ECF2' },
  questionNumber: { color: COLORS.primary, fontSize: 11, fontWeight: '900', letterSpacing: 1 },
  questionText: { color: COLORS.dark, fontSize: 21, fontWeight: '900', lineHeight: 30, marginTop: 11 },
  selectHint: { color: COLORS.muted, fontSize: 13, marginTop: 8, marginBottom: 19 },

  optionButton: { minHeight: 57, backgroundColor: '#F7F8FB', borderWidth: 1, borderColor: '#E6EAF0', borderRadius: 13, padding: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 11 },
  selectedOption: { minHeight: 57, backgroundColor: '#E8F2FF', borderWidth: 2, borderColor: COLORS.blue, borderRadius: 13, padding: 11, flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 11 },
  correctOption: { minHeight: 57, backgroundColor: '#E6F7F0', borderWidth: 2, borderColor: COLORS.green, borderRadius: 13, padding: 11, flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 11 },
  wrongOption: { minHeight: 57, backgroundColor: '#FCEAEA', borderWidth: 2, borderColor: COLORS.red, borderRadius: 13, padding: 11, flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 11 },
  optionLetter: { width: 31, height: 31, borderRadius: 9, backgroundColor: '#E9EDF3', alignItems: 'center', justifyContent: 'center' },
  optionLetterText: { color: COLORS.dark, fontSize: 12, fontWeight: '900' },
  optionText: { flex: 1, color: COLORS.dark, fontSize: 14, fontWeight: '700', lineHeight: 21 },
  selectedOptionText: { color: COLORS.blue, fontWeight: '800' },
  correctOptionText: { color: COLORS.green, fontWeight: '800' },
  wrongOptionText: { color: COLORS.red, fontWeight: '800' },

  feedbackCard: { borderRadius: 13, padding: 14, marginTop: 7, marginBottom: 14 },
  feedbackTitle: { fontSize: 15, fontWeight: '900' },
  feedbackDescription: { color: COLORS.dark, fontSize: 13, lineHeight: 21, marginTop: 5 },
  checkAnswerButton: { height: 52, backgroundColor: COLORS.primary, borderRadius: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, marginTop: 12 },
  checkAnswerText: { color: '#FFFFFF', fontSize: 15, fontWeight: '900' },
  disabledButton: { opacity: 0.45 },

  finalResultCard: { backgroundColor: '#FFFFFF', borderRadius: 21, padding: 23, alignItems: 'center', borderWidth: 1, borderColor: '#E9ECF2' },
  trophyCircle: { width: 82, height: 82, borderRadius: 27, backgroundColor: '#FFF4DF', alignItems: 'center', justifyContent: 'center' },
  finalTitle: { color: COLORS.dark, fontSize: 23, fontWeight: '900', marginTop: 17 },
  finalScore: { color: COLORS.primary, fontSize: 38, fontWeight: '900', marginTop: 9 },
  finalDescription: { color: COLORS.muted, fontSize: 14, textAlign: 'center', lineHeight: 22, marginTop: 9 },
  scoreTrack: { height: 11, width: '100%', backgroundColor: '#E9EDF3', borderRadius: 10, overflow: 'hidden', marginTop: 21, marginBottom: 21 },
  scoreFill: { height: '100%', backgroundColor: COLORS.green, borderRadius: 10 },
  retryButton: { height: 51, width: '100%', backgroundColor: COLORS.primary, borderRadius: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9 },
  retryText: { color: '#FFFFFF', fontSize: 15, fontWeight: '900' },
  backToWordsButton: { padding: 14, marginTop: 5 },
  backToWordsText: { color: COLORS.blue, fontSize: 13, fontWeight: '900' },
  exitQuizButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, padding: 15, marginTop: 9 },
  exitQuizText: { color: COLORS.primary, fontSize: 13, fontWeight: '900' },
  footerText: { color: '#9AA3B2', fontSize: 12, fontWeight: '600', textAlign: 'center', marginTop: 23 },
});
