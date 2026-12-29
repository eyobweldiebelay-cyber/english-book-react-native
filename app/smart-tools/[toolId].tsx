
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

import { router, useLocalSearchParams } from 'expo-router';

import {
  ArrowLeft,
  SpellCheck,
  Sparkles,
  CheckCircle2,
  XCircle,
  RotateCcw,
  AlertCircle,
  Lightbulb,
  ClipboardCheck,
} from 'lucide-react-native';

const COLORS = {
  primary: '#D9433D',
  background: '#F4F6FA',
  dark: '#202939',
  muted: '#7B8494',
  green: '#159B72',
  red: '#D9433D',
  blue: '#2878D0',
};

type GrammarIssue = {
  wrong: string;
  correct: string;
  explanation: string;
};

const RULES = [
  {
    pattern: /\bI\s+is\b/gi,
    replacement: 'I am',
    explanation: 'Use "am" with the subject "I".',
  },
  {
    pattern: /\b(he|she|it)\s+are\b/gi,
    replacement: '$1 is',
    explanation: 'Use "is" with he, she, or it.',
  },
  {
    pattern: /\b(they|we|you)\s+is\b/gi,
    replacement: '$1 are',
    explanation: 'Use "are" with they, we, or you.',
  },
  {
    pattern: /\b(he|she|it)\s+go\b/gi,
    replacement: '$1 goes',
    explanation: 'In the simple present tense, add -s or -es to the verb with he, she, or it.',
  },
  {
    pattern: /\b(he|she|it)\s+have\b/gi,
    replacement: '$1 has',
    explanation: 'Use "has" with he, she, or it.',
  },
  {
    pattern: /\b(he|she|it)\s+don't\b/gi,
    replacement: '$1 does not',
    explanation: 'Use "does not" with he, she, or it.',
  },
  {
    pattern: /\b(they|we|you)\s+doesn't\b/gi,
    replacement: '$1 do not',
    explanation: 'Use "do not" with they, we, or you.',
  },
  {
    pattern: /\bdoesn't\s+goes\b/gi,
    replacement: 'does not go',
    explanation: 'After "does not", use the base form of the verb.',
  },
  {
    pattern: /\bdoesn't\s+has\b/gi,
    replacement: 'does not have',
    explanation: 'After "does not", use the base form "have".',
  },
  {
    pattern: /\b(a)\s+(apple|egg|orange|umbrella|elephant)\b/gi,
    replacement: 'an $2',
    explanation: 'Use "an" before a vowel sound.',
  },
  {
    pattern: /\b(an)\s+(book|car|dog|house|university)\b/gi,
    replacement: 'a $2',
    explanation: 'Use "a" before a consonant sound.',
  },
];

function checkGrammar(input: string) {
  let corrected = input.trim();

  const issues: GrammarIssue[] = [];

  RULES.forEach((rule) => {
    const match = corrected.match(rule.pattern);

    if (match) {
      issues.push({
        wrong: match[0],
        correct: match[0].replace(
          rule.pattern,
          rule.replacement
        ),
        explanation: rule.explanation,
      });

      corrected = corrected.replace(
        rule.pattern,
        rule.replacement
      );
    }
  });

  // Capitalize the first letter.
  if (corrected.length > 0 && /^[a-z]/.test(corrected)) {
    const original = corrected[0];

    corrected =
      original.toUpperCase() + corrected.slice(1);

    issues.push({
      wrong: original,
      correct: original.toUpperCase(),
      explanation: 'Start every complete sentence with a capital letter.',
    });
  }

  // Add punctuation if the sentence has no ending punctuation.
  if (
    corrected.length > 0 &&
    !/[.!?]$/.test(corrected)
  ) {
    corrected += '.';

    issues.push({
      wrong: 'No ending punctuation',
      correct: '.',
      explanation: 'Complete sentences should normally end with a period, question mark, or exclamation mark.',
    });
  }

  return {
    corrected,
    issues,
  };
}

export default function SmartToolDetailScreen() {
  const { toolId } = useLocalSearchParams<{ toolId: string }>();

  const [input, setInput] = useState('');
  const [corrected, setCorrected] = useState('');
  const [issues, setIssues] = useState<GrammarIssue[]>([]);
  const [hasChecked, setHasChecked] = useState(false);

  const isGrammar = toolId === 'grammar';

  const handleCheck = () => {
    if (!input.trim()) {
      return;
    }

    const result = checkGrammar(input);

    setCorrected(result.corrected);
    setIssues(result.issues);
    setHasChecked(true);
  };

  const handleClear = () => {
    setInput('');
    setCorrected('');
    setIssues([]);
    setHasChecked(false);
  };

  const handleUseCorrection = () => {
    setInput(corrected);
    setCorrected('');
    setIssues([]);
    setHasChecked(false);
  };

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/smart-tools');
    }
  };

  if (!isGrammar) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable onPress={goBack} style={styles.backButton}>
            <ArrowLeft size={23} color="#FFFFFF" />
          </Pressable>

          <Text style={styles.headerTitle}>Smart Tools</Text>

          <View style={styles.headerSpace} />
        </View>

        <View style={styles.comingSoon}>
          <SpellCheck size={48} color={COLORS.primary} />
          <Text style={styles.comingTitle}>Coming Soon</Text>
          <Text style={styles.comingDescription}>
            This learning tool is not available yet.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable onPress={goBack} style={styles.backButton}>
          <ArrowLeft size={23} color="#FFFFFF" />
        </Pressable>

        <Text style={styles.headerTitle}>
          Grammar Checker
        </Text>

        <View style={styles.headerSpace} />
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.container}>

            {/* Page Introduction */}
            <View style={styles.introCard}>
              <View style={styles.introIcon}>
                <SpellCheck size={30} color="#FFFFFF" />
              </View>

              <View style={styles.introContent}>
                <Text style={styles.introTitle}>
                  Improve Your Grammar
                </Text>

                <Text style={styles.introDescription}>
                  Write a sentence and check it for common
                  grammar mistakes.
                </Text>
              </View>
            </View>

            {/* Writing Area */}
            <View style={styles.editorCard}>
              <View style={styles.cardHeading}>
                <View style={styles.headingLeft}>
                  <ClipboardCheck
                    size={21}
                    color={COLORS.blue}
                  />
                  <Text style={styles.cardTitle}>
                    Your Sentence
                  </Text>
                </View>

                <Text style={styles.characterCount}>
                  {input.length} characters
                </Text>
              </View>

              <TextInput
                style={styles.textInput}
                value={input}
                onChangeText={(value) => {
                  setInput(value);
                  setHasChecked(false);
                  setCorrected('');
                  setIssues([]);
                }}
                placeholder="Example: she go to school every day"
                placeholderTextColor="#A0A8B5"
                multiline
                textAlignVertical="top"
                maxLength={2000}
              />

              <View style={styles.editorFooter}>
                <Text style={styles.editorHint}>
                  Write your English sentence here.
                </Text>

                <Pressable
                  onPress={handleClear}
                  style={styles.clearButton}
                >
                  <RotateCcw size={15} color={COLORS.red} />
                  <Text style={styles.clearText}>Clear</Text>
                </Pressable>
              </View>

              <Pressable
                onPress={handleCheck}
                disabled={!input.trim()}
                style={({ pressed }) => [
                  styles.checkButton,
                  !input.trim() && styles.disabledButton,
                  pressed && input.trim() && styles.pressed,
                ]}
              >
                <Sparkles size={20} color="#FFFFFF" />

                <Text style={styles.checkButtonText}>
                  Check Grammar
                </Text>
              </Pressable>
            </View>

            {/* Results */}
            {hasChecked && (
              <View style={styles.resultsSection}>

                <View style={styles.resultsHeading}>
                  <View style={styles.resultsHeadingLeft}>
                    <CheckCircle2
                      size={23}
                      color={COLORS.green}
                    />

                    <Text style={styles.resultsTitle}>
                      Grammar Results
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.resultBadge,
                      {
                        backgroundColor:
                          issues.length === 0
                            ? '#E6F7F0'
                            : '#FFF1E8',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.resultBadgeText,
                        {
                          color:
                            issues.length === 0
                              ? COLORS.green
                              : '#D17A27',
                        },
                      ]}
                    >
                      {issues.length === 0
                        ? 'No issues found'
                        : `${issues.length} suggestion${issues.length > 1 ? 's' : ''}`}
                    </Text>
                  </View>
                </View>

                {/* Corrected Sentence */}
                <View style={styles.correctCard}>
                  <View style={styles.correctHeader}>
                    <CheckCircle2
                      size={19}
                      color={COLORS.green}
                    />

                    <Text style={styles.correctLabel}>
                      Corrected Sentence
                    </Text>
                  </View>

                  <Text style={styles.correctSentence}>
                    {corrected}
                  </Text>

                  <Pressable
                    onPress={handleUseCorrection}
                    style={styles.useButton}
                  >
                    <Text style={styles.useButtonText}>
                      Use Corrected Sentence
                    </Text>
                  </Pressable>
                </View>

                {/* Mistakes */}
                <View style={styles.issuesHeading}>
                  <AlertCircle
                    size={21}
                    color={COLORS.red}
                  />

                  <Text style={styles.issuesTitle}>
                    Grammar Explanation
                  </Text>
                </View>

                {issues.length === 0 ? (
                  <View style={styles.successCard}>
                    <CheckCircle2
                      size={35}
                      color={COLORS.green}
                    />

                    <Text style={styles.successTitle}>
                      Excellent Work!
                    </Text>

                    <Text style={styles.successDescription}>
                      No common grammar issues were found
                      in this sentence.
                    </Text>
                  </View>
                ) : (
                  issues.map((issue, index) => (
                    <View
                      key={`${index}-${issue.wrong}`}
                      style={styles.issueCard}
                    >
                      <View style={styles.issueNumber}>
                        <Text style={styles.issueNumberText}>
                          {index + 1}
                        </Text>
                      </View>

                      <View style={styles.issueContent}>
                        <View style={styles.comparisonRow}>
                          <View style={styles.wrongBox}>
                            <XCircle
                              size={15}
                              color={COLORS.red}
                            />

                            <Text style={styles.wrongText}>
                              {issue.wrong}
                            </Text>
                          </View>

                          <Text style={styles.arrowText}>→</Text>

                          <View style={styles.rightBox}>
                            <CheckCircle2
                              size={15}
                              color={COLORS.green}
                            />

                            <Text style={styles.rightText}>
                              {issue.correct}
                            </Text>
                          </View>
                        </View>

                        <Text style={styles.explanation}>
                          {issue.explanation}
                        </Text>
                      </View>
                    </View>
                  ))
                )}
              </View>
            )}

            {/* Learning Tip */}
            <View style={styles.tipCard}>
              <View style={styles.tipIcon}>
                <Lightbulb size={23} color="#D18A20" />
              </View>

              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>
                  Grammar Learning Tip
                </Text>

                <Text style={styles.tipDescription}>
                  Always check subject-verb agreement.
                  For example: "She goes" is correct,
                  not "She go".
                </Text>
              </View>
            </View>

            <Text style={styles.footerText}>
              Practice every day to improve your English.
            </Text>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  safeArea: {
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
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    textAlign: 'center',
  },

  headerSpace: {
    width: 38,
  },

  scrollContent: {
    paddingBottom: 35,
  },

  container: {
    width: '100%',
    maxWidth: 750,
    alignSelf: 'center',
    padding: 18,
  },

  introCard: {
    backgroundColor: '#263B78',
    borderRadius: 20,
    padding: 19,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 19,
  },

  introIcon: {
    width: 55,
    height: 55,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.17)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  introContent: {
    flex: 1,
  },

  introTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },

  introDescription: {
    color: '#E1E8FA',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
  },

  editorCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E9ECF2',
    elevation: 3,
    shadowColor: '#202939',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  cardHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  headingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  cardTitle: {
    color: COLORS.dark,
    fontSize: 17,
    fontWeight: '900',
  },

  characterCount: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '600',
  },

  textInput: {
    minHeight: 170,
    backgroundColor: '#F7F8FB',
    borderWidth: 1,
    borderColor: '#E6EAF0',
    borderRadius: 14,
    padding: 16,
    fontSize: 17,
    lineHeight: 28,
    color: COLORS.dark,
    fontWeight: '500',
  },

  editorFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 17,
  },

  editorHint: {
    color: COLORS.muted,
    fontSize: 11,
  },

  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    padding: 7,
  },

  clearText: {
    color: COLORS.red,
    fontSize: 12,
    fontWeight: '800',
  },

  checkButton: {
    height: 53,
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  checkButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },

  disabledButton: {
    opacity: 0.45,
  },

  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },

  resultsSection: {
    marginTop: 25,
  },

  resultsHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    flexWrap: 'wrap',
    gap: 10,
  },

  resultsHeadingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  resultsTitle: {
    color: COLORS.dark,
    fontSize: 19,
    fontWeight: '900',
  },

  resultBadge: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 9,
  },

  resultBadgeText: {
    fontSize: 11,
    fontWeight: '900',
  },

  correctCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 17,
    borderWidth: 1,
    borderColor: '#D9EEE4',
    borderLeftWidth: 4,
    borderLeftColor: COLORS.green,
    marginBottom: 22,
  },

  correctHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  correctLabel: {
    color: COLORS.green,
    fontSize: 14,
    fontWeight: '900',
  },

  correctSentence: {
    color: COLORS.dark,
    fontSize: 19,
    fontWeight: '800',
    lineHeight: 31,
    marginTop: 13,
  },

  useButton: {
    backgroundColor: '#E6F7F0',
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 10,
    marginTop: 16,
  },

  useButtonText: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '900',
  },

  issuesHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 13,
  },

  issuesTitle: {
    color: COLORS.dark,
    fontSize: 17,
    fontWeight: '900',
  },

  issueCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E9ECF2',
  },

  issueNumber: {
    width: 29,
    height: 29,
    borderRadius: 10,
    backgroundColor: '#FCEAEA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  issueNumberText: {
    color: COLORS.red,
    fontSize: 13,
    fontWeight: '900',
  },

  issueContent: {
    flex: 1,
  },

  comparisonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 7,
  },

  wrongBox: {
    backgroundColor: '#FCEAEA',
    paddingHorizontal: 9,
    paddingVertical: 8,
    borderRadius: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  wrongText: {
    color: COLORS.red,
    fontSize: 12,
    fontWeight: '800',
  },

  arrowText: {
    color: '#929BA9',
    fontSize: 17,
    fontWeight: '900',
  },

  rightBox: {
    backgroundColor: '#E6F7F0',
    paddingHorizontal: 9,
    paddingVertical: 8,
    borderRadius: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  rightText: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '800',
  },

  explanation: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 11,
  },

  successCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 23,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D9EEE4',
  },

  successTitle: {
    color: COLORS.green,
    fontSize: 19,
    fontWeight: '900',
    marginTop: 12,
  },

  successDescription: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 7,
  },

  tipCard: {
    backgroundColor: '#FFF8E9',
    borderRadius: 17,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 23,
    borderWidth: 1,
    borderColor: '#F5E9CF',
  },

  tipIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#FFEDC9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  tipContent: {
    flex: 1,
  },

  tipTitle: {
    color: '#94651B',
    fontSize: 15,
    fontWeight: '900',
  },

  tipDescription: {
    color: '#806B4A',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 6,
  },

  footerText: {
    color: '#9AA3B2',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 22,
  },

  comingSoon: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  comingTitle: {
    color: COLORS.dark,
    fontSize: 23,
    fontWeight: '900',
    marginTop: 16,
  },

  comingDescription: {
    color: COLORS.muted,
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
});
