
import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { useLocalSearchParams } from 'expo-router';

import {
  BookOpen,
  Lightbulb,
  AlertCircle,
  Mic,
  Languages,
  PenLine,
  GraduationCap,
  CheckCircle2,
} from 'lucide-react-native';

import AppHeader from '../../src/components/common/AppHeader';
import { safeGoBack } from '../../src/utils/navigation';

type LessonSection = {
  title: string;
  explanation: string;
  examples: string[];
};

type Lesson = {
  title: string;
  subtitle: string;
  color: string;
  lightColor: string;
  icon: any;
  sections: LessonSection[];
};

const lessons: Record<string, Lesson> = {
  'grammar-guides': {
    title: 'Grammar Guides',
    subtitle: 'Understand English grammar step by step',
    color: 'rgb(67, 217, 67)',
    lightColor: '#FFF0F0',
    icon: BookOpen,
    sections: [
      {
        title: 'Parts of Speech',
        explanation:
          'Parts of speech are the main groups of words in English. Each group has a different job in a sentence.',
        examples: [
          'Noun: The student reads a book.',
          'Verb: She writes every day.',
          'Adjective: He is a clever boy.',
          'Adverb: She speaks clearly.',
        ],
      },
      {
        title: 'English Tenses',
        explanation:
          'Tenses show when an action happens. The three basic time groups are present, past, and future.',
        examples: [
          'Present: I study English.',
          'Past: I studied English.',
          'Future: I will study English.',
        ],
      },
      {
        title: 'Sentence Structure',
        explanation:
          'A sentence is a group of words that expresses a complete idea. A basic English sentence often follows Subject + Verb + Object.',
        examples: [
          'I read a book.',
          'She likes English.',
          'They play football.',
        ],
      },
    ],
  },

  'learning-tips': {
    title: 'English Learning Tips',
    subtitle: 'Build better English learning habits',
    color: '#D58A18',
    lightColor: '#FFF5E4',
    icon: Lightbulb,
    sections: [
      {
        title: 'Practice Every Day',
        explanation:
          'Regular practice helps you remember new words and grammar rules. Even a short daily session can improve your English.',
        examples: [
          'Learn five new words every day.',
          'Write three sentences in English.',
          'Read a short English paragraph.',
        ],
      },
      {
        title: 'Listen to English',
        explanation:
          'Listening helps you understand pronunciation, vocabulary, and natural conversations.',
        examples: [
          'Listen to English conversations.',
          'Watch videos with English subtitles.',
          'Repeat sentences you hear.',
        ],
      },
      {
        title: 'Think in English',
        explanation:
          'Try to describe everyday activities in English. This helps you become more comfortable using the language.',
        examples: [
          'I am going to school.',
          'I am eating breakfast.',
          'I am reading a book.',
        ],
      },
    ],
  },

  'common-mistakes': {
    title: 'Common English Mistakes',
    subtitle: 'Learn to recognize and correct mistakes',
    color: 'rgb(76, 95, 200)',
    lightColor: '#FFF0F2',
    icon: AlertCircle,
    sections: [
      {
        title: 'Subject–Verb Agreement',
        explanation:
          'The verb must agree with its subject. Singular subjects generally take singular verbs in the present simple tense.',
        examples: [
          'Incorrect: She go to school.',
          'Correct: She goes to school.',
          'Correct: They go to school.',
        ],
      },
      {
        title: 'Using Articles',
        explanation:
          'Use a, an, and the correctly. A and an refer to non-specific singular countable nouns. The refers to something specific.',
        examples: [
          'I saw a dog.',
          'She ate an apple.',
          'The dog is sleeping.',
        ],
      },
      {
        title: 'Using Prepositions',
        explanation:
          'Prepositions show relationships involving time, place, or direction.',
        examples: [
          'The book is on the table.',
          'I wake up at 6 o’clock.',
          'She lives in Ethiopia.',
        ],
      },
    ],
  },

  pronunciation: {
    title: 'Pronunciation Guide',
    subtitle: 'Improve your English speaking skills',
    color: '#1689AD',
    lightColor: '#EAF8FD',
    icon: Mic,
    sections: [
      {
        title: 'Vowel Sounds',
        explanation:
          'English has short and long vowel sounds. Practicing these sounds helps make your speech clearer.',
        examples: [
          'Short sound: sit, pen, cup.',
          'Long sound: seat, see, food.',
          'Practice saying each word slowly.',
        ],
      },
      {
        title: 'Word Stress',
        explanation:
          'Word stress means saying one syllable more strongly than the others.',
        examples: [
          'TAble',
          'TEAcher',
          'beGIN',
        ],
      },
      {
        title: 'Speaking Practice',
        explanation:
          'Speaking aloud regularly helps you develop confidence and clearer pronunciation.',
        examples: [
          'Read a paragraph aloud.',
          'Repeat short conversations.',
          'Record your voice and listen.',
        ],
      },
    ],
  },

  'vocabulary-expressions': {
    title: 'Vocabulary and Expressions',
    subtitle: 'Learn useful English words and phrases',
    color: '#7955C7',
    lightColor: '#F2EDFF',
    icon: Languages,
    sections: [
      {
        title: 'Everyday Vocabulary',
        explanation:
          'Everyday vocabulary includes words used in common situations such as school, work, shopping, and daily activities.',
        examples: [
          'Purchase – to buy something.',
          'Assist – to help someone.',
          'Choose – to select something.',
        ],
      },
      {
        title: 'Synonyms and Antonyms',
        explanation:
          'Synonyms are words with similar meanings. Antonyms are words with opposite meanings.',
        examples: [
          'Happy – Glad (synonym).',
          'Big – Large (synonym).',
          'Hot – Cold (antonym).',
        ],
      },
      {
        title: 'Common Expressions',
        explanation:
          'Expressions are groups of words commonly used together in everyday communication.',
        examples: [
          'How are you?',
          'Nice to meet you.',
          'Thank you very much.',
          'See you later.',
        ],
      },
    ],
  },

  'writing-skills': {
    title: 'Writing Skills',
    subtitle: 'Learn to write clearly and correctly',
    color: '#21865E',
    lightColor: '#EAF8F0',
    icon: PenLine,
    sections: [
      {
        title: 'Writing Sentences',
        explanation:
          'A good sentence expresses a complete idea. Begin with a capital letter and finish with the correct punctuation.',
        examples: [
          'My name is John.',
          'I enjoy learning English.',
          'She works at a school.',
        ],
      },
      {
        title: 'Writing Paragraphs',
        explanation:
          'A paragraph develops one main idea. It usually contains a topic sentence, supporting details, and a concluding sentence.',
        examples: [
          'Topic: My School.',
          'Supporting detail: My school has many students.',
          'Conclusion: I enjoy studying there.',
        ],
      },
      {
        title: 'Writing Emails',
        explanation:
          'A formal email should have a greeting, a clear message, and a polite closing.',
        examples: [
          'Dear Mr. Smith,',
          'I am writing to ask about the course.',
          'Kind regards,',
        ],
      },
    ],
  },

  'study-strategies': {
    title: 'Study Strategies',
    subtitle: 'Make your English study more effective',
    color: '#B84E8A',
    lightColor: '#FCEEF6',
    icon: GraduationCap,
    sections: [
      {
        title: 'Set Learning Goals',
        explanation:
          'Clear goals help you understand what you want to achieve and keep your learning organized.',
        examples: [
          'Learn 20 new words each week.',
          'Read one English story every day.',
          'Practice speaking for 10 minutes.',
        ],
      },
      {
        title: 'Review What You Learn',
        explanation:
          'Reviewing helps you remember information. Return to previous lessons regularly instead of studying everything only once.',
        examples: [
          'Review yesterday’s vocabulary.',
          'Read your grammar notes again.',
          'Practice previously learned exercises.',
        ],
      },
      {
        title: 'Test Your Knowledge',
        explanation:
          'Tests and exercises help you discover what you understand and what you need to practice more.',
        examples: [
          'Answer grammar questions.',
          'Complete vocabulary exercises.',
          'Write a short paragraph.',
        ],
      },
    ],
  },
};

export default function LearnMoreTopicScreen() {
  const params = useLocalSearchParams<{
    topicId?: string | string[];
  }>();

  const topicId = Array.isArray(params.topicId)
    ? params.topicId[0]
    : params.topicId;

  const lesson = topicId ? lessons[topicId] : undefined;

  if (!lesson) {
    return (
      <SafeAreaView style={styles.safe}>
        <AppHeader
          title="Learn More"
          onBack={() => safeGoBack()}
        />
        <View style={styles.notFound}>
          <Text style={styles.notFoundTitle}>Topic not found</Text>
          <Text style={styles.notFoundText}>
            Please return and select another learning topic.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const LessonIcon = lesson.icon;

  return (
    <SafeAreaView style={styles.safe}>
      <AppHeader
        title={lesson.title}
       
        onBack={() => safeGoBack()}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.intro,
            { backgroundColor: lesson.lightColor },
          ]}
        >
          <View
            style={[
              styles.introIcon,
              { backgroundColor: lesson.color },
            ]}
          >
            <LessonIcon size={32} color="#FFFFFF" />
          </View>

          <Text style={[styles.introTitle, { color: lesson.color }]}>
            {lesson.title}
          </Text>

          <Text style={styles.introSubtitle}>
            {lesson.subtitle}
          </Text>
        </View>

        {lesson.sections.map((section, index) => (
          <View key={section.title} style={styles.sectionCard}>
            <View style={styles.sectionHeading}>
              <View
                style={[
                  styles.number,
                  { backgroundColor: lesson.color },
                ]}
              >
                <Text style={styles.numberText}>
                  {index + 1}
                </Text>
              </View>

              <Text
                style={[
                  styles.sectionTitle,
                  { color: lesson.color },
                ]}
              >
                {section.title}
              </Text>
            </View>

            <Text style={styles.explanation}>
              {section.explanation}
            </Text>

            <View
              style={[
                styles.exampleBox,
                { backgroundColor: lesson.lightColor },
              ]}
            >
              <Text
                style={[
                  styles.exampleTitle,
                  { color: lesson.color },
                ]}
              >
                EXAMPLES
              </Text>

              {section.examples.map((example, exampleIndex) => (
                <View
                  key={`${section.title}-${exampleIndex}`}
                  style={styles.exampleRow}
                >
                  <CheckCircle2
                    size={19}
                    color={lesson.color}
                  />
                  <Text style={styles.exampleText}>
                    {example}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        ))}

        <View style={styles.finish}>
          <CheckCircle2 size={26} color="#21865E" />
          <Text style={styles.finishText}>
            Great work! Review these lessons and practice using
            what you have learned.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F3F5FA',
  },
  content: {
    padding: 18,
    paddingBottom: 35,
  },
  intro: {
    padding: 22,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 22,
  },
  introIcon: {
    width: 65,
    height: 65,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  introTitle: {
    fontSize: 25,
    fontWeight: '900',
    textAlign: 'center',
  },
  introSubtitle: {
    fontSize: 16,
    color: '#535B6C',
    textAlign: 'center',
    marginTop: 9,
    lineHeight: 24,
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 19,
    marginBottom: 17,
    borderWidth: 1,
    borderColor: '#E5E8F0',
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  number: {
    width: 39,
    height: 39,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  numberText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  sectionTitle: {
    flex: 1,
    fontSize: 21,
    fontWeight: '900',
  },
  explanation: {
    fontSize: 17,
    lineHeight: 27,
    color: '#343B4A',
    marginBottom: 18,
  },
  exampleBox: {
    borderRadius: 13,
    padding: 16,
  },
  exampleTitle: {
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 13,
  },
  exampleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  exampleText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: '#303747',
    marginLeft: 10,
  },
  finish: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E9F7EF',
    borderRadius: 14,
    padding: 17,
    marginTop: 4,
  },
  finishText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 23,
    fontWeight: '600',
    color: '#246847',
    marginLeft: 12,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  notFoundTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: 'rgb(180, 67, 217)',
  },
  notFoundText: {
    fontSize: 17,
    color: '#555D6E',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 25,
  },
});
