
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

import {
  PenLine,
  ArrowLeft,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  FileText,
  Target,
} from 'lucide-react-native';

import { safeGoBack } from '../../src/utils/navigation';

const COLORS = {
  red: 'rgb(13, 80, 189)',
  dark: '#202938',
  grey: '#718096',
  light: '#F5F6FA',
  white: '#FFFFFF',
  border: '#E5E7EB',
  green: '#16845B',
  blue: '#3478C7',
  orange: '#D9822B',
};

const SAMPLE_TEXT =
  'Learning English is important for everyone. It helps people communicate with others and find better opportunities. We should practice reading, writing, speaking, and listening every day.';

export default function WritingAssistantScreen() {
  const [writing, setWriting] = useState('');
  const [feedback, setFeedback] = useState<string[]>([]);
  const [reviewed, setReviewed] = useState(false);

  const words = writing.trim()
    ? writing.trim().split(/\s+/).length
    : 0;

  const characters = writing.length;

  const sentences = writing.trim()
    ? writing.split(/[.!?]+/).filter((item) => item.trim()).length
    : 0;

  const paragraphs = writing.trim()
    ? writing.split(/\n\s*\n/).filter((item) => item.trim()).length
    : 0;

  const reviewWriting = () => {
    const text = writing.trim();

    if (!text) {
      setFeedback(['Please write something before reviewing.']);
      setReviewed(true);
      return;
    }

    const suggestions: string[] = [];

    if (text[0] !== text[0].toUpperCase()) {
      suggestions.push(
        'Start your writing with a capital letter.'
      );
    }

    if (!/[.!?]$/.test(text)) {
      suggestions.push(
        'Add a full stop, question mark, or exclamation mark at the end.'
      );
    }

    if (/\s{2,}/.test(text)) {
      suggestions.push(
        'Remove unnecessary spaces between words.'
      );
    }

    if (/\b(i|im|ive|ill)\b/i.test(text)) {
      suggestions.push(
        'Remember to write the pronoun "I" with a capital letter.'
      );
    }

    if (sentences === 1 && words > 20) {
      suggestions.push(
        'Your writing has one long sentence. Consider dividing it into shorter sentences.'
      );
    }

    if (words < 10) {
      suggestions.push(
        'Your writing is very short. Add more details and examples.'
      );
    } else if (words >= 10 && words < 40) {
      suggestions.push(
        'Good start! Add more supporting details to develop your ideas.'
      );
    } else if (words >= 40) {
      suggestions.push(
        'Good length! Check that every sentence supports your main idea.'
      );
    }

    if (paragraphs === 1 && words > 60) {
      suggestions.push(
        'Consider dividing your writing into separate paragraphs.'
      );
    }

    if (
      !/\b(because|however|therefore|also|first|finally|for example)\b/i.test(text)
    ) {
      suggestions.push(
        'Try using linking words such as "however", "because", and "therefore".'
      );
    }

    if (suggestions.length === 0) {
      suggestions.push(
        'Great work! Your writing passed these basic checks. Continue improving your vocabulary and ideas.'
      );
    }

    setFeedback(suggestions);
    setReviewed(true);
  };

  const clearWriting = () => {
    setWriting('');
    setFeedback([]);
    setReviewed(false);
  };

  const useExample = () => {
    setWriting(SAMPLE_TEXT);
    setFeedback([]);
    setReviewed(false);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        style="light"
       
      
      />

      <KeyboardAvoidingView
        style={styles.safe}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* FIXED RED HEADER */}
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => safeGoBack()}
            hitSlop={10}
          >
            <ArrowLeft color={COLORS.white} size={27} />
          </Pressable>

          <Text style={styles.headerTitle}>
           Writing Assistant
          </Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* INTRODUCTION */}
          <View style={styles.introCard}>
            <View style={styles.introIcon}>
              <PenLine color={COLORS.red} size={27} />
            </View>

            <View style={styles.introContent}>
              <Text style={styles.introTitle}>
                Write with confidence
              </Text>
              <Text style={styles.introDescription}>
                Write your paragraph and get useful suggestions
                to improve your writing.
              </Text>
            </View>
          </View>

          {/* WRITING AREA */}
          <View style={styles.editorCard}>
            <View style={styles.editorHeading}>
              <View style={styles.headingLeft}>
                <FileText color={COLORS.red} size={21} />
                <Text style={styles.cardTitle}>
                  Your writing
                </Text>
              </View>

              <Text style={styles.counter}>
                {words} words
              </Text>
            </View>

            <TextInput
              style={styles.editor}
              value={writing}
              onChangeText={(text) => {
                setWriting(text);
                setFeedback([]);
                setReviewed(false);
              }}
              placeholder="Start writing your paragraph here..."
              placeholderTextColor="#A0A8B5"
              multiline
              textAlignVertical="top"
            />

            <View style={styles.editorFooter}>
              <Text style={styles.characterCount}>
                {characters} characters
              </Text>

              <Pressable
                style={styles.exampleButton}
                onPress={useExample}
              >
                <Text style={styles.exampleButtonText}>
                  Use Example
                </Text>
              </Pressable>
            </View>

            <Pressable
              style={styles.reviewButton}
              onPress={reviewWriting}
            >
              <CheckCircle2 color={COLORS.white} size={21} />
              <Text style={styles.reviewButtonText}>
                Review My Writing
              </Text>
            </Pressable>
          </View>

          {/* WRITING STATISTICS */}
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>
              Writing Statistics
            </Text>

            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{words}</Text>
                <Text style={styles.statLabel}>Words</Text>
              </View>

              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{sentences}</Text>
                <Text style={styles.statLabel}>Sentences</Text>
              </View>

              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{paragraphs}</Text>
                <Text style={styles.statLabel}>Paragraphs</Text>
              </View>
            </View>
          </View>

          {/* REVIEW RESULTS */}
          {reviewed && (
            <View style={styles.feedbackCard}>
              <View style={styles.feedbackHeading}>
                <View style={styles.feedbackIcon}>
                  <Target color={COLORS.green} size={22} />
                </View>

                <View style={styles.feedbackHeadingText}>
                  <Text style={styles.feedbackTitle}>
                    Writing Review
                  </Text>
                  <Text style={styles.feedbackSubtitle}>
                    Suggestions to improve your writing
                  </Text>
                </View>
              </View>

              {feedback.map((item, index) => (
                <View key={index} style={styles.feedbackItem}>
                  <Lightbulb
                    color={COLORS.orange}
                    size={20}
                  />
                  <Text style={styles.feedbackText}>
                    {item}
                  </Text>
                </View>
              ))}

              <Text style={styles.feedbackNote}>
                This review uses basic writing rules. It does not
                replace a full grammar checker or AI writing service.
              </Text>
            </View>
          )}

          {/* WRITING TIPS */}
          <View style={styles.tipsCard}>
            <View style={styles.tipsHeading}>
              <Lightbulb color={COLORS.orange} size={23} />
              <Text style={styles.cardTitle}>
                Writing Tips
              </Text>
            </View>

            <View style={styles.tipItem}>
              <Text style={styles.tipNumber}>01</Text>
              <Text style={styles.tipText}>
                Start with a clear main idea.
              </Text>
            </View>

            <View style={styles.tipItem}>
              <Text style={styles.tipNumber}>02</Text>
              <Text style={styles.tipText}>
                Use correct punctuation and capitalization.
              </Text>
            </View>

            <View style={styles.tipItem}>
              <Text style={styles.tipNumber}>03</Text>
              <Text style={styles.tipText}>
                Connect your ideas using linking words.
              </Text>
            </View>

            <View style={styles.tipItem}>
              <Text style={styles.tipNumber}>04</Text>
              <Text style={styles.tipText}>
                Read your writing again before finishing.
              </Text>
            </View>
          </View>

          {/* CLEAR */}
          <Pressable
            style={styles.clearButton}
            onPress={clearWriting}
          >
            <RotateCcw color={COLORS.red} size={19} />
            <Text style={styles.clearText}>
              Clear Writing
            </Text>
          </Pressable>

          <Text style={styles.footer}>
            Practice every day. Become a better writer.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.light,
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
    padding: 18,
    paddingBottom: 40,
    width: '100%',
    maxWidth: 700,
    alignSelf: 'center',
  },

  introCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF0EF',
    borderRadius: 17,
    padding: 17,
    marginBottom: 20,
  },

  introIcon: {
    width: 53,
    height: 53,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  introContent: {
    flex: 1,
    marginLeft: 13,
  },

  introTitle: {
    color: COLORS.dark,
    fontSize: 17,
    fontWeight: '800',
  },

  introDescription: {
    color: COLORS.grey,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 4,
  },

  editorCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  editorHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  cardTitle: {
    color: COLORS.dark,
    fontSize: 17,
    fontWeight: '800',
  },

  counter: {
    color: COLORS.grey,
    fontSize: 13,
    fontWeight: '600',
  },

  editor: {
    minHeight: 190,
    marginTop: 16,
    padding: 14,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: '#FAFBFD',
    color: COLORS.dark,
    fontSize: 17,
    lineHeight: 27,
    textAlignVertical: 'top',
  },

  editorFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  characterCount: {
    color: COLORS.grey,
    fontSize: 12,
  },

  exampleButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 9,
    backgroundColor: '#EEF4FF',
  },

  exampleButtonText: {
    color: COLORS.blue,
    fontSize: 13,
    fontWeight: '700',
  },

  reviewButton: {
    backgroundColor: COLORS.red,
    borderRadius: 13,
    padding: 16,
    marginTop: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },

  reviewButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '800',
  },

  statsSection: {
    marginTop: 23,
  },

  sectionTitle: {
    color: COLORS.dark,
    fontSize: 19,
    fontWeight: '800',
    marginBottom: 12,
  },

  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },

  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    paddingVertical: 17,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  statNumber: {
    color: COLORS.red,
    fontSize: 25,
    fontWeight: '900',
  },

  statLabel: {
    color: COLORS.grey,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 5,
  },

  feedbackCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 18,
    marginTop: 22,
    borderWidth: 1,
    borderColor: '#CDEBDD',
  },

  feedbackHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },

  feedbackIcon: {
    width: 43,
    height: 43,
    backgroundColor: '#EAF7F1',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  feedbackHeadingText: {
    marginLeft: 12,
    flex: 1,
  },

  feedbackTitle: {
    color: COLORS.dark,
    fontSize: 18,
    fontWeight: '800',
  },

  feedbackSubtitle: {
    color: COLORS.grey,
    fontSize: 12,
    marginTop: 3,
  },

  feedbackItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  feedbackText: {
    flex: 1,
    color: COLORS.dark,
    fontSize: 15,
    lineHeight: 23,
  },

  feedbackNote: {
    color: COLORS.grey,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 12,
    fontStyle: 'italic',
  },

  tipsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 18,
    marginTop: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  tipsHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },

  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 12,
  },

  tipNumber: {
    color: COLORS.red,
    fontSize: 14,
    fontWeight: '900',
  },

  tipText: {
    flex: 1,
    color: COLORS.dark,
    fontSize: 14,
    lineHeight: 21,
  },

  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    padding: 15,
    marginTop: 18,
  },

  clearText: {
    color: COLORS.red,
    fontSize: 15,
    fontWeight: '800',
  },

  footer: {
    textAlign: 'center',
    color: COLORS.grey,
    fontSize: 12,
    marginTop: 10,
  },
});
