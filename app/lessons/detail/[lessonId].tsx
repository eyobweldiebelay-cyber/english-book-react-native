
import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

// ============================================
// PARTS OF SPEECH DATA
// ============================================

const parts = [
  {
    name: 'Noun',
    color: '#D8A52C',
    definition: 'A noun names a person, place, thing, or idea.',
    explanation:
      'We use nouns to identify people, places, objects, animals, and ideas.',
    examples: ['The book is interesting.', 'Mary is a student.'],
    key: 'book',
  },
  {
    name: 'Pronoun',
    color: '#718FAF',
    definition: 'A pronoun is a word used instead of a noun.',
    explanation:
      'Pronouns help us avoid repeating the same noun many times in a sentence.',
    examples: ['She is reading a book.', 'They are students.'],
    key: 'She',
  },
  {
    name: 'Adjective',
    color: '#91BA36',
    definition: 'An adjective describes a noun or pronoun.',
    explanation:
      'Adjectives give us more information about a person, place, animal, or thing.',
    examples: ['This is a beautiful book.', 'He is a clever student.'],
    key: 'beautiful',
  },
  {
    name: 'Verb',
    color: '#D94C43',
    definition: 'A verb expresses an action or state.',
    explanation:
      'Verbs tell us what someone or something does, or what state they are in.',
    examples: ['Students study English.', 'She is happy.'],
    key: 'study',
  },
  {
    name: 'Adverb',
    color: '#8964C4',
    definition: 'An adverb modifies a verb, adjective, or another adverb.',
    explanation:
      'Adverbs often tell us how, when, where, or how often an action happens.',
    examples: ['He speaks clearly.', 'She runs quickly.'],
    key: 'clearly',
  },
  {
    name: 'Preposition',
    color: '#28A69A',
    definition: 'A preposition shows the relationship between words.',
    explanation:
      'Prepositions often show position, direction, time, or relationships.',
    examples: ['The book is on the table.', 'She arrived at school.'],
    key: 'on',
  },
  {
    name: 'Conjunction',
    color: '#E28C43',
    definition: 'A conjunction joins words, phrases, or clauses.',
    explanation:
      'Conjunctions connect ideas and help us make longer sentences.',
    examples: ['I like tea and coffee.', 'I stayed home because it rained.'],
    key: 'and',
  },
  {
    name: 'Interjection',
    color: '#5278D8',
    definition: 'An interjection expresses sudden emotion or feeling.',
    explanation:
      'Interjections express feelings such as surprise, happiness, sadness, or excitement.',
    examples: ['Wow! That is wonderful.', 'Oh! I forgot my book.'],
    key: 'Wow',
  },
];

// ============================================
// REUSABLE TEXT COMPONENTS
// ============================================

function BoldText({ children }: { children: React.ReactNode }) {
  return <Text style={styles.bold}>{children}</Text>;
}

function UnderlineText({ children }: { children: React.ReactNode }) {
  return <Text style={styles.underline}>{children}</Text>;
}

function SectionTitle({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <View style={styles.sectionTitleContainer}>
      <Text style={styles.romanNumber}>{number}.</Text>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.bulletRow}>
      <Text style={styles.bulletSymbol}>•</Text>
      <View style={styles.bulletContent}>
        <Text style={styles.bodyText}>{children}</Text>
      </View>
    </View>
  );
}

function NumberedItem({
  number,
  children,
}: {
  number: number;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.numberedItem}>
      <Text style={styles.listNumber}>{number}.</Text>
      <View style={styles.numberedContent}>
        <Text style={styles.bodyText}>{children}</Text>
      </View>
    </View>
  );
}

function ExampleCard({
  number,
  children,
}: {
  number: number;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.exampleCard}>
      <Text style={styles.exampleNumber}>Example {number}</Text>
      <Text style={styles.exampleSentence}>{children}</Text>
    </View>
  );
}

// ============================================
// MAIN LESSON SCREEN
// ============================================

export default function LessonDetailScreen() {
  const params = useLocalSearchParams<{
    lessonId?: string | string[];
  }>();

  const lessonId = Array.isArray(params.lessonId)
    ? params.lessonId[0]
    : params.lessonId;

  const normalizedLessonId = lessonId?.trim().toLowerCase();

  const isIntroduction = normalizedLessonId === 'introduction';

  const selectedPart = parts.find(
    (part) => part.name.toLowerCase() === normalizedLessonId
  );

  const title = isIntroduction
    ? 'Introduction'
    : selectedPart?.name ?? 'Lesson';

  // ============================================
  // STEP-BY-STEP BACK NAVIGATION
  // ============================================

  const handleBack = () => {
    // Return to the immediately previous screen.
    if (router.canGoBack()) {
      router.back();
    } else {
      // Fallback if this screen was opened directly.
      router.replace('/lessons/parts-of-speech');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* TOP HEADER */}

      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          style={styles.backButton}
          accessibilityLabel="Go back to Parts of Speech"
        >
          <ArrowLeft color="#FFFFFF" size={24} />
        </Pressable>

        <Text style={styles.headerTitle} numberOfLines={1}>
          {title}
        </Text>
      </View>

      {/* SCROLLABLE LESSON CONTENT */}

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* INTRODUCTION TO ENGLISH GRAMMAR */}

        {isIntroduction ? (
          <>
            <Text style={styles.mainTitle}>
              INTRODUCTION TO ENGLISH GRAMMAR
            </Text>

            <Text style={styles.bodyText}>
              English is one of the most widely used languages
              in the world. People use English in education,
              business, technology, communication, and everyday life.
            </Text>

            <Text style={styles.bodyText}>
              To communicate effectively in English, we need
              to understand how the language works. This is
              where <BoldText>English Grammar</BoldText> becomes important.
            </Text>

            <SectionTitle number="I" title="What Is Grammar?" />

            <Text style={styles.bodyText}>
              <UnderlineText>Grammar</UnderlineText> is the system
              of rules that explains how words are formed,
              arranged, and used to make meaningful sentences.
            </Text>

            <Text style={styles.bodyText}>
              In simple words, grammar teaches us how to use
              English correctly when we speak, read, and write.
            </Text>

            <View style={styles.definitionBox}>
              <Text style={styles.definitionLabel}>
                IMPORTANT DEFINITION
              </Text>
              <Text style={styles.definitionText}>
                Grammar is the set of rules that helps us
                use words correctly to form meaningful sentences.
              </Text>
            </View>

            <SectionTitle
              number="II"
              title="Why Is Grammar Important?"
            />

            <Text style={styles.bodyText}>
              Grammar is important because it helps us
              communicate clearly and correctly.
            </Text>

            <Text style={styles.subHeading}>
              Grammar helps us to:
            </Text>

            <Bullet>
              <BoldText>Speak correctly:</BoldText> Use correct
              words and sentence structures when speaking.
            </Bullet>

            <Bullet>
              <BoldText>Write correctly:</BoldText> Construct
              meaningful and grammatically correct sentences.
            </Bullet>

            <Bullet>
              <BoldText>Communicate clearly:</BoldText> Express
              our thoughts and ideas so other people can understand.
            </Bullet>

            <Bullet>
              <BoldText>Improve reading:</BoldText> Understand
              the meaning of written English.
            </Bullet>

            <Bullet>
              <BoldText>Build confidence:</BoldText> Use English
              more effectively in education and everyday life.
            </Bullet>

            <SectionTitle number="III" title="Words and Sentences" />

            <Text style={styles.bodyText}>
              Before learning grammar topics, we should
              understand two basic language units:
              <BoldText> words </BoldText>and
              <BoldText> sentences.</BoldText>
            </Text>

            <Text style={styles.subHeading}>A. Word</Text>

            <Text style={styles.bodyText}>
              A <UnderlineText>word</UnderlineText> is a basic
              unit of language that carries meaning.
            </Text>

            <Text style={styles.bodyText}>Examples:</Text>

            <Bullet>Book</Bullet>
            <Bullet>Student</Bullet>
            <Bullet>Beautiful</Bullet>
            <Bullet>Study</Bullet>

            <Text style={styles.subHeading}>B. Sentence</Text>

            <Text style={styles.bodyText}>
              A <UnderlineText>sentence</UnderlineText> is a
              group of words that expresses a complete thought.
            </Text>

            <ExampleCard number={1}>
              <BoldText>Students</BoldText> study English.
            </ExampleCard>

            <ExampleCard number={2}>
              She reads a <BoldText>book</BoldText>.
            </ExampleCard>

            <View style={styles.noteBox}>
              <Text style={styles.noteTitle}>REMEMBER</Text>
              <Text style={styles.noteText}>
                A complete sentence usually begins with a
                capital letter and ends with a punctuation mark,
                such as a full stop, question mark, or exclamation mark.
              </Text>
            </View>

            <SectionTitle
              number="IV"
              title="Main Areas of English Grammar"
            />

            <Text style={styles.bodyText}>
              English grammar has several important topics.
              Each topic helps us understand a different part
              of the English language.
            </Text>

            <NumberedItem number={1}>
              <BoldText>Parts of Speech:</BoldText> The different
              classes of words according to their functions.
            </NumberedItem>

            <NumberedItem number={2}>
              <BoldText>Phrases and Clauses:</BoldText> Groups
              of words that work together in sentences.
            </NumberedItem>

            <NumberedItem number={3}>
              <BoldText>Singular and Plural:</BoldText> The forms
              used to show one or more than one.
            </NumberedItem>

            <NumberedItem number={4}>
              <BoldText>Tenses:</BoldText> Forms of verbs that
              show the time of an action or state.
            </NumberedItem>

            <NumberedItem number={5}>
              <BoldText>Articles:</BoldText> Words such as
              a, an, and the.
            </NumberedItem>

            <NumberedItem number={6}>
              <BoldText>Sentence Structure:</BoldText> How
              words are organized to form sentences.
            </NumberedItem>

            <NumberedItem number={7}>
              <BoldText>Conditionals:</BoldText> Sentences
              that express conditions and their results.
            </NumberedItem>

            <SectionTitle
              number="V"
              title="Examples of Correct English"
            />

            <Text style={styles.bodyText}>
              Read these sentences carefully. Notice how
              words are arranged to communicate complete ideas.
            </Text>

            <ExampleCard number={1}>
              <BoldText>She</BoldText> is a student.
            </ExampleCard>

            <ExampleCard number={2}>
              <BoldText>They</BoldText> play football.
            </ExampleCard>

            <ExampleCard number={3}>
              I <BoldText>read</BoldText> a book every day.
            </ExampleCard>

            <ExampleCard number={4}>
              This is a <BoldText>beautiful</BoldText> flower.
            </ExampleCard>

            <SectionTitle number="VI" title="Summary" />

            <View style={styles.summaryBox}>
              <Text style={styles.summaryTitle}>
                What Have We Learned?
              </Text>

              <Bullet>
                Grammar is a system of rules for using language.
              </Bullet>

              <Bullet>
                Words are basic units of language.
              </Bullet>

              <Bullet>
                Sentences express complete thoughts.
              </Bullet>

              <Bullet>
                Grammar improves speaking, reading, and writing.
              </Bullet>

              <Bullet>
                English grammar contains many important topics.
              </Bullet>
            </View>
          </>
        ) : selectedPart ? (
          <>
            <Text
              style={[
                styles.mainTitle,
                { color: selectedPart.color },
              ]}
            >
              {selectedPart.name.toUpperCase()}
            </Text>

            <SectionTitle number="I" title="Definition" />

            <Text style={styles.bodyText}>
              {selectedPart.definition}
            </Text>

            <SectionTitle number="II" title="Explanation" />

            <Text style={styles.bodyText}>
              {selectedPart.explanation}
            </Text>

            <SectionTitle number="III" title="Examples" />

            {selectedPart.examples.map((example, index) => (
              <ExampleCard key={index} number={index + 1}>
                {example}
              </ExampleCard>
            ))}

            <View style={styles.noteBox}>
              <Text style={styles.noteTitle}>REMEMBER</Text>
              <Text style={styles.noteText}>
                Understanding the function of a word in a
                sentence helps you identify its part of speech.
              </Text>
            </View>
          </>
        ) : (
          <View>
            <Text style={styles.mainTitle}>Lesson Not Found</Text>
            <Text style={styles.bodyText}>
              We could not find this lesson. Please go back
              to the lesson list and select a valid topic.
            </Text>
            <Pressable onPress={handleBack} style={styles.fallbackButton}>
              <Text style={styles.fallbackButtonText}>Go Back</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// ============================================
// STYLES
// ============================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    height: 58,
    backgroundColor: '#D94C43',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },

  backButton: {
    width: 42,
    height: 42,
    justifyContent: 'center',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    marginLeft: 5,
  },

  content: {
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 45,
  },

  mainTitle: {
    color: '#D94C43',
    fontSize: 21,
    fontWeight: 'bold',
    lineHeight: 29,
    marginBottom: 18,
  },

  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 13,
    paddingBottom: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA',
  },

  romanNumber: {
    color: '#D94C43',
    fontSize: 17,
    fontWeight: 'bold',
    marginRight: 10,
  },

  sectionTitle: {
    color: '#333333',
    fontSize: 17,
    fontWeight: 'bold',
    flex: 1,
  },

  subHeading: {
    color: '#D94C43',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 13,
    marginBottom: 10,
  },

  bodyText: {
    color: '#383838',
    fontSize: 15,
    lineHeight: 27,
    textAlign: 'justify',
    marginBottom: 13,
  },

  bold: {
    fontWeight: 'bold',
    color: '#252525',
  },

  underline: {
    textDecorationLine: 'underline',
    textDecorationColor: '#D94C43',
    fontWeight: 'bold',
  },

  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 9,
  },

  bulletSymbol: {
    color: '#D94C43',
    fontSize: 20,
    marginRight: 10,
    lineHeight: 26,
  },

  bulletContent: {
    flex: 1,
  },

  numberedItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },

  listNumber: {
    color: '#D94C43',
    fontSize: 15,
    fontWeight: 'bold',
    width: 28,
    lineHeight: 27,
  },

  numberedContent: {
    flex: 1,
  },

  definitionBox: {
    backgroundColor: '#FFF4F2',
    borderLeftWidth: 4,
    borderLeftColor: '#D94C43',
    padding: 15,
    marginTop: 5,
    marginBottom: 12,
    borderRadius: 5,
  },

  definitionLabel: {
    color: '#D94C43',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  definitionText: {
    color: '#333333',
    fontSize: 15,
    lineHeight: 25,
    fontWeight: '500',
  },

  exampleCard: {
    backgroundColor: '#F7F7F7',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 7,
    padding: 14,
    marginBottom: 11,
  },

  exampleNumber: {
    color: '#D94C43',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 7,
  },

  exampleSentence: {
    color: '#333333',
    fontSize: 15,
    lineHeight: 26,
  },

  noteBox: {
    backgroundColor: '#FFF9E9',
    borderLeftWidth: 4,
    borderLeftColor: '#D8A52C',
    padding: 15,
    borderRadius: 5,
    marginTop: 16,
    marginBottom: 12,
  },

  noteTitle: {
    color: '#A47B19',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  noteText: {
    color: '#444444',
    fontSize: 14,
    lineHeight: 24,
  },

  summaryBox: {
    backgroundColor: '#F5F7FA',
    padding: 15,
    borderRadius: 7,
    marginTop: 5,
  },

  summaryTitle: {
    color: '#D94C43',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 14,
  },

  fallbackButton: {
    backgroundColor: '#D94C43',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
  },

  fallbackButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
