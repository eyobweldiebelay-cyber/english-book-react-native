
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';

import { router } from 'expo-router';

import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  PenLine,
} from 'lucide-react-native';

const TIPS = [
  {
    id: 1,
    title: 'Sentence Structure',
    subtitle: 'Learn how to build correct sentences',
    level: 'Beginner',
    icon: 'sentence',
    description:
      'A sentence is a group of words that expresses a complete idea. A basic English sentence usually contains a subject and a verb.',
    rule: 'Subject + Verb + Object',
    examples: [
      {
        wrong: 'She beautiful.',
        correct: 'She is beautiful.',
        explanation: 'A linking verb is needed.',
      },
      {
        wrong: 'I English study.',
        correct: 'I study English.',
        explanation: 'Use the correct English word order.',
      },
    ],
  },
  {
    id: 2,
    title: 'Paragraph Writing',
    subtitle: 'Organize your ideas clearly',
    level: 'Beginner',
    icon: 'paragraph',
    description:
      'A paragraph is a group of related sentences about one main idea. A good paragraph has an introduction, supporting details, and a conclusion.',
    rule: 'Topic Sentence + Supporting Sentences + Conclusion',
    examples: [
      {
        wrong: 'Writing many unrelated ideas together.',
        correct: 'Keep all sentences focused on one main topic.',
        explanation: 'A paragraph should communicate one main idea.',
      },
    ],
  },
  {
    id: 3,
    title: 'Capitalization',
    subtitle: 'Know when to use capital letters',
    level: 'Beginner',
    icon: 'capital',
    description:
      'Capital letters are important in English writing. They make sentences clear and follow standard writing rules.',
    rule: 'Always capitalize the first word of a sentence.',
    examples: [
      {
        wrong: 'my name is john.',
        correct: 'My name is John.',
        explanation: 'Capitalize the first word and proper names.',
      },
      {
        wrong: 'i live in ethiopia.',
        correct: 'I live in Ethiopia.',
        explanation: 'Always capitalize I and country names.',
      },
    ],
  },
  {
    id: 4,
    title: 'Punctuation',
    subtitle: 'Use punctuation marks correctly',
    level: 'Beginner',
    icon: 'punctuation',
    description:
      'Punctuation marks help readers understand your meaning. They show pauses, questions, and the end of sentences.',
    rule: 'Use punctuation to make your meaning clear.',
    examples: [
      {
        wrong: 'Where are you',
        correct: 'Where are you?',
        explanation: 'Use a question mark for a direct question.',
      },
      {
        wrong: 'I like English',
        correct: 'I like English.',
        explanation: 'Use a full stop at the end of a statement.',
      },
    ],
  },
  {
    id: 5,
    title: 'Linking Words',
    subtitle: 'Connect sentences and ideas',
    level: 'Intermediate',
    icon: 'linking',
    description:
      'Linking words connect ideas and make your writing flow naturally. They help readers understand how your ideas relate to each other.',
    rule: 'Use linking words to connect related ideas.',
    examples: [
      {
        wrong: 'I was tired. I finished my homework.',
        correct: 'I was tired, but I finished my homework.',
        explanation: 'But shows contrast between two ideas.',
      },
      {
        wrong: 'It was raining. We stayed home.',
        correct: 'Because it was raining, we stayed home.',
        explanation: 'Because explains the reason.',
      },
    ],
  },
  {
    id: 6,
    title: 'Common Writing Mistakes',
    subtitle: 'Avoid frequent English writing errors',
    level: 'Intermediate',
    icon: 'mistakes',
    description:
      'Learning from common mistakes helps you become a better writer. Pay attention to subject-verb agreement, spelling, and sentence structure.',
    rule: 'Check your grammar before finishing your writing.',
    examples: [
      {
        wrong: 'He go to school every day.',
        correct: 'He goes to school every day.',
        explanation: 'Use goes with he, she, and it in the present simple.',
      },
      {
        wrong: 'They is happy.',
        correct: 'They are happy.',
        explanation: 'Use are with they.',
      },
      {
        wrong: 'I have a informations.',
        correct: 'I have some information.',
        explanation: 'Information is an uncountable noun.',
      },
    ],
  },
];

export default function WritingTipsScreen() {
  const [expandedTip, setExpandedTip] = useState<number | null>(1);

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/reading-writing');
    }
  };

  const toggleTip = (id: number) => {
    setExpandedTip((current) => current === id ? null : id);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={goBack}
          style={styles.backButton}
          hitSlop={10}
        >
          <ArrowLeft size={23} color="#FFFFFF" />
        </Pressable>

        <Text style={styles.headerTitle}>Writing Tips</Text>

        <View style={styles.headerSpace} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.heroCard}>
          <View style={styles.heroIcon}>
            <PenLine size={29} color="#D9433D" />
          </View>

          <Text style={styles.heroTitle}>
            Become a Better Writer
          </Text>

          <Text style={styles.heroDescription}>
            Learn important English writing rules, understand
            examples, and improve your writing step by step.
          </Text>

          <View style={styles.heroStats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>06</Text>
              <Text style={styles.statLabel}>Lessons</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statNumber}>02</Text>
              <Text style={styles.statLabel}>Levels</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statNumber}>Free</Text>
              <Text style={styles.statLabel}>Learning</Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Writing Lessons</Text>
          <Text style={styles.sectionSubtitle}>
            Select a lesson to learn more
          </Text>
        </View>

        {TIPS.map((tip, index) => {
          const expanded = expandedTip === tip.id;

          return (
            <View key={tip.id} style={styles.lessonCard}>
              <Pressable
                onPress={() => toggleTip(tip.id)}
                style={styles.lessonHeader}
              >
                <View style={styles.lessonNumber}>
                  <Text style={styles.lessonNumberText}>
                    {String(index + 1).padStart(2, '0')}
                  </Text>
                </View>

                <View style={styles.lessonInfo}>
                  <Text style={styles.lessonTitle}>
                    {tip.title}
                  </Text>

                  <Text style={styles.lessonSubtitle}>
                    {tip.subtitle}
                  </Text>

                  <Text style={styles.levelText}>
                    {tip.level}
                  </Text>
                </View>

                <View style={styles.expandIcon}>
                  {expanded ? (
                    <ChevronUp size={21} color="#D9433D" />
                  ) : (
                    <ChevronDown size={21} color="#7B8493" />
                  )}
                </View>
              </Pressable>

              {expanded && (
                <View style={styles.lessonContent}>
                  <View style={styles.contentDivider} />

                  <Text style={styles.contentHeading}>
                    Explanation
                  </Text>

                  <Text style={styles.description}>
                    {tip.description}
                  </Text>

                  <View style={styles.ruleBox}>
                    <Lightbulb size={19} color="#D18A20" />

                    <View style={styles.ruleContent}>
                      <Text style={styles.ruleLabel}>
                        Important Rule
                      </Text>

                      <Text style={styles.ruleText}>
                        {tip.rule}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.contentHeading}>
                    Examples
                  </Text>

                  {tip.examples.map((example, exampleIndex) => (
                    <View
                      key={`${tip.id}-${exampleIndex}`}
                      style={styles.exampleCard}
                    >
                      <View style={styles.exampleRow}>
                        <View style={styles.wrongIcon}>
                          <Text style={styles.wrongIconText}>✕</Text>
                        </View>

                        <View style={styles.exampleTextContainer}>
                          <Text style={styles.exampleLabel}>
                            Incorrect / Before
                          </Text>

                          <Text style={styles.wrongText}>
                            {example.wrong}
                          </Text>
                        </View>
                      </View>

                      <View style={styles.exampleRow}>
                        <View style={styles.correctIcon}>
                          <CheckCircle2
                            size={19}
                            color="#239B68"
                          />
                        </View>

                        <View style={styles.exampleTextContainer}>
                          <Text style={styles.correctLabel}>
                            Correct / After
                          </Text>

                          <Text style={styles.correctText}>
                            {example.correct}
                          </Text>
                        </View>
                      </View>

                      <Text style={styles.explanationText}>
                        {example.explanation}
                      </Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          );
        })}

        <View style={styles.finalTipCard}>
          <BookOpen size={22} color="#D9433D" />

          <Text style={styles.finalTipTitle}>
            Practice Every Day
          </Text>

          <Text style={styles.finalTipText}>
            Read English texts, write a few sentences every day,
            and review your mistakes. Regular practice will help
            you become a confident English writer.
          </Text>
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FC',
  },
  header: {
    height: 58,
    backgroundColor: '#D9433D',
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
    marginHorizontal: 8,
  },
  headerSpace: {
    width: 36,
  },
  scrollContent: {
    width: '100%',
    maxWidth: 750,
    alignSelf: 'center',
    padding: 18,
  },
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 21,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0E9E8',
    marginBottom: 27,
  },
  heroIcon: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: '#FFF0EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#202939',
    textAlign: 'center',
  },
  heroDescription: {
    fontSize: 15,
    lineHeight: 24,
    color: '#747F90',
    textAlign: 'center',
    marginTop: 9,
  },
  heroStats: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 22,
    paddingTop: 17,
    borderTopWidth: 1,
    borderTopColor: '#EEF0F4',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 19,
    fontWeight: '900',
    color: '#D9433D',
  },
  statLabel: {
    fontSize: 12,
    color: '#8992A1',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#E9ECF2',
  },
  sectionHeading: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '900',
    color: '#202939',
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#8992A1',
    marginTop: 5,
  },
  lessonCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E9ECF2',
    marginBottom: 12,
    overflow: 'hidden',
  },
  lessonHeader: {
    minHeight: 91,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },
  lessonNumber: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: '#FFF0EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  lessonNumberText: {
    color: '#D9433D',
    fontSize: 15,
    fontWeight: '900',
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#283244',
  },
  lessonSubtitle: {
    fontSize: 12,
    color: '#8992A1',
    marginTop: 5,
  },
  levelText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#D9433D',
    marginTop: 6,
  },
  expandIcon: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  lessonContent: {
    paddingHorizontal: 16,
    paddingBottom: 17,
  },
  contentDivider: {
    height: 1,
    backgroundColor: '#EEF0F4',
    marginBottom: 16,
  },
  contentHeading: {
    fontSize: 16,
    fontWeight: '900',
    color: '#283244',
    marginBottom: 9,
  },
  description: {
    fontSize: 15,
    lineHeight: 25,
    color: '#596579',
    marginBottom: 15,
  },
  ruleBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF8E9',
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
    gap: 10,
  },
  ruleContent: {
    flex: 1,
  },
  ruleLabel: {
    fontSize: 12,
    fontWeight: '900',
    color: '#9A681B',
    marginBottom: 5,
  },
  ruleText: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 23,
    color: '#806B4A',
  },
  exampleCard: {
    backgroundColor: '#F8F9FC',
    borderRadius: 12,
    padding: 13,
    marginBottom: 11,
    gap: 13,
  },
  exampleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  wrongIcon: {
    width: 25,
    height: 25,
    borderRadius: 8,
    backgroundColor: '#FCE9E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  wrongIconText: {
    color: '#D9433D',
    fontSize: 14,
    fontWeight: '900',
  },
  correctIcon: {
    width: 25,
    height: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  exampleTextContainer: {
    flex: 1,
  },
  exampleLabel: {
    color: '#D9433D',
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 4,
  },
  wrongText: {
    color: '#A63F3B',
    fontSize: 15,
    lineHeight: 23,
    fontWeight: '600',
  },
  correctLabel: {
    color: '#239B68',
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 4,
  },
  correctText: {
    color: '#16784E',
    fontSize: 15,
    lineHeight: 23,
    fontWeight: '700',
  },
  explanationText: {
    fontSize: 13,
    lineHeight: 20,
    color: '#747F90',
    borderTopWidth: 1,
    borderTopColor: '#E9ECF2',
    paddingTop: 10,
  },
  finalTipCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 18,
    borderWidth: 1,
    borderColor: '#F0E9E8',
    marginTop: 12,
  },
  finalTipTitle: {
    color: '#283244',
    fontSize: 17,
    fontWeight: '900',
    marginTop: 10,
  },
  finalTipText: {
    color: '#687386',
    fontSize: 14,
    lineHeight: 23,
    marginTop: 7,
  },
  bottomSpace: {
    height: 25,
  },
});
