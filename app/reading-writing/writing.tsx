
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { router } from 'expo-router';

import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  PenLine,
  RotateCcw,
} from 'lucide-react-native';

const TOPICS = [
  {
    id: 'daily',
    title: 'My Daily Routine',
    level: 'Beginner',
    description: 'Describe what you usually do every day.',
    instruction:
      'Write 5–8 sentences about your daily activities. Explain what you do in the morning, afternoon, and evening.',
    tip: 'Use the present simple tense, such as: I wake up, I study, and I go to work.',
  },
  {
    id: 'family',
    title: 'My Family',
    level: 'Beginner',
    description: 'Write about your family members.',
    instruction:
      'Write 5–8 sentences about your family. Include how many people are in your family and what they do.',
    tip: 'Use words such as father, mother, brother, sister, and parents.',
  },
  {
    id: 'education',
    title: 'The Importance of Education',
    level: 'Intermediate',
    description: 'Explain why education is important.',
    instruction:
      'Write 8–10 sentences explaining how education helps people and society.',
    tip: 'Use connecting words such as because, also, therefore, and for example.',
  },
  {
    id: 'technology',
    title: 'Technology in Our Life',
    level: 'Intermediate',
    description: 'Explain how technology affects daily life.',
    instruction:
      'Write 8–10 sentences about the advantages and disadvantages of technology.',
    tip: 'Organize your ideas into an introduction, supporting points, and a conclusion.',
  },
  {
    id: 'environment',
    title: 'Protecting the Environment',
    level: 'Intermediate',
    description: 'Write about keeping our environment clean.',
    instruction:
      'Write 8–10 sentences about environmental problems and how people can help.',
    tip: 'Use action words such as protect, reduce, recycle, and prevent.',
  },
];

export default function WritingPracticeScreen() {
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [writing, setWriting] = useState('');

  const wordCount = writing.trim()
    ? writing.trim().split(/\s+/).length
    : 0;

  const characterCount = writing.length;

  const clearWriting = () => {
    setWriting('');
  };

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/reading-writing');
    }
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

        <Text style={styles.headerTitle}>Writing Practice</Text>

        <View style={styles.headerSpace} />
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardArea}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.introCard}>
            <View style={styles.introIcon}>
              <PenLine size={25} color="#D9433D" />
            </View>

            <View style={styles.introText}>
              <Text style={styles.introTitle}>
                Improve Your Writing
              </Text>

              <Text style={styles.introDescription}>
                Choose a topic, organize your ideas, and practice
                writing in English.
              </Text>
            </View>
          </View>

          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>Choose a Topic</Text>
            <Text style={styles.sectionSubtitle}>
              Select one writing exercise
            </Text>
          </View>

          <View style={styles.topicList}>
            {TOPICS.map((topic) => {
              const active = selectedTopic.id === topic.id;

              return (
                <Pressable
                  key={topic.id}
                  onPress={() => setSelectedTopic(topic)}
                  style={[
                    styles.topicCard,
                    active && styles.activeTopicCard,
                  ]}
                >
                  <View style={styles.topicIcon}>
                    <BookOpen
                      size={20}
                      color={active ? '#D9433D' : '#687386'}
                    />
                  </View>

                  <View style={styles.topicInfo}>
                    <Text style={styles.topicTitle}>
                      {topic.title}
                    </Text>

                    <Text style={styles.topicDescription}>
                      {topic.description}
                    </Text>

                    <Text style={styles.topicLevel}>
                      {topic.level}
                    </Text>
                  </View>

                  {active && (
                    <CheckCircle2
                      size={21}
                      color="#D9433D"
                    />
                  )}
                </Pressable>
              );
            })}
          </View>

          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>Your Writing Task</Text>
            <Text style={styles.sectionSubtitle}>
              Read the instructions before you start
            </Text>
          </View>

          <View style={styles.instructionCard}>
            <Text style={styles.instructionTitle}>
              {selectedTopic.title}
            </Text>

            <Text style={styles.instructionText}>
              {selectedTopic.instruction}
            </Text>

            <View style={styles.tipBox}>
              <Lightbulb size={19} color="#D18A20" />

              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Writing Tip</Text>
                <Text style={styles.tipText}>
                  {selectedTopic.tip}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.editorHeading}>
            <View>
              <Text style={styles.sectionTitle}>Start Writing</Text>
              <Text style={styles.sectionSubtitle}>
                Write your answer below
              </Text>
            </View>

            <Pressable
              onPress={clearWriting}
              style={styles.clearButton}
            >
              <RotateCcw size={15} color="#D9433D" />
              <Text style={styles.clearButtonText}>Clear</Text>
            </Pressable>
          </View>

          <View style={styles.editorCard}>
            <TextInput
              style={styles.textInput}
              value={writing}
              onChangeText={setWriting}
              placeholder="Start writing your sentences here..."
              placeholderTextColor="#A0A7B3"
              multiline
              textAlignVertical="top"
              autoCapitalize="sentences"
              autoCorrect
            />

            <View style={styles.editorFooter}>
              <View style={styles.countItem}>
                <Text style={styles.countNumber}>{wordCount}</Text>
                <Text style={styles.countLabel}>Words</Text>
              </View>

              <View style={styles.countDivider} />

              <View style={styles.countItem}>
                <Text style={styles.countNumber}>
                  {characterCount}
                </Text>
                <Text style={styles.countLabel}>Characters</Text>
              </View>
            </View>
          </View>

          <View style={styles.reminderCard}>
            <Lightbulb size={19} color="#D18A20" />

            <Text style={styles.reminderText}>
              Remember: Start each sentence with a capital letter
              and use correct punctuation.
            </Text>
          </View>

          <View style={styles.bottomSpace} />
        </ScrollView>
      </KeyboardAvoidingView>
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
  keyboardArea: {
    flex: 1,
  },
  scrollContent: {
    width: '100%',
    maxWidth: 750,
    alignSelf: 'center',
    padding: 18,
  },
  introCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#F0E9E8',
  },
  introIcon: {
    width: 49,
    height: 49,
    borderRadius: 14,
    backgroundColor: '#FFF0EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  introText: {
    flex: 1,
  },
  introTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#202939',
    marginBottom: 5,
  },
  introDescription: {
    fontSize: 13,
    lineHeight: 20,
    color: '#747F90',
  },
  sectionHeading: {
    marginBottom: 13,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#202939',
  },
  sectionSubtitle: {
    color: '#8992A1',
    fontSize: 13,
    marginTop: 4,
  },
  topicList: {
    gap: 10,
    marginBottom: 26,
  },
  topicCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E9ECF2',
  },
  activeTopicCard: {
    borderColor: '#D9433D',
    backgroundColor: '#FFF9F8',
  },
  topicIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#F1F3F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  topicInfo: {
    flex: 1,
  },
  topicTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#283244',
  },
  topicDescription: {
    fontSize: 12,
    color: '#8992A1',
    marginTop: 4,
  },
  topicLevel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D9433D',
    marginTop: 6,
  },
  instructionCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E9ECF2',
    marginBottom: 25,
  },
  instructionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#283244',
    marginBottom: 9,
  },
  instructionText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#657083',
  },
  tipBox: {
    flexDirection: 'row',
    backgroundColor: '#FFF8E9',
    padding: 12,
    borderRadius: 11,
    marginTop: 16,
    alignItems: 'flex-start',
  },
  tipContent: {
    flex: 1,
    marginLeft: 9,
  },
  tipTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#9A681B',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 12,
    lineHeight: 19,
    color: '#806B4A',
  },
  editorHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 9,
    backgroundColor: '#FFF0EF',
    gap: 6,
  },
  clearButtonText: {
    color: '#D9433D',
    fontSize: 12,
    fontWeight: '800',
  },
  editorCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E4E8EF',
    overflow: 'hidden',
  },
 textInput: {
  minHeight: 280,
  padding: 20,
  fontSize: 19,
  lineHeight: 32,
  color: '#202939',
  fontWeight: '500',
  textAlignVertical: 'top',
 
},
  editorFooter: {
    borderTopWidth: 1,
    borderTopColor: '#EEF0F4',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 17,
  },
  countItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  countNumber: {
    color: '#D9433D',
    fontSize: 13,
    fontWeight: '800',
  },
  countLabel: {
    color: '#8992A1',
    fontSize: 12,
  },
  countDivider: {
    width: 1,
    height: 17,
    backgroundColor: '#E5E8EE',
    marginHorizontal: 17,
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF8E9',
    padding: 13,
    borderRadius: 12,
    marginTop: 17,
    gap: 9,
  },
  reminderText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    color: '#806B4A',
  },
  bottomSpace: {
    height: 25,
  },
});
