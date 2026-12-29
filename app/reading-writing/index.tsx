
import React from 'react';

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
  BookOpen,
  PenLine,
  Lightbulb,
  ChevronRight,
  GraduationCap,
} from 'lucide-react-native';

import AppHeader from '../../src/components/common/AppHeader';

const COLORS = {
  primary: '#159DB5',
  background: '#F7F8FC',
  text: '#252A38',
  muted: '#7B8190',
  border: '#E9ECF2',
};

type SectionCardProps = {
  title: string;
  description: string;
  subtitle: string;
  color: string;
  background: string;
  icon: React.ReactNode;
  onPress: () => void;
};

function SectionCard({
  title,
  description,
  subtitle,
  color,
  background,
  icon,
  onPress,
}: SectionCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={[styles.iconBox, { backgroundColor: background }]}>
        {icon}
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.cardSubtitle}>{subtitle}</Text>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDescription}>{description}</Text>
      </View>

      <View style={[styles.arrowBox, { backgroundColor: background }]}>
        <ChevronRight size={21} color={color} />
      </View>
    </Pressable>
  );
}

export default function ReadingWritingScreen() {
  return (
    <SafeAreaView style={styles.root}>
      <AppHeader title="Reading & Writing" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.container}>
          <View style={styles.hero}>
            <View style={styles.heroIcon}>
              <GraduationCap size={29} color="#FFFFFF" />
            </View>

            <Text style={styles.heroTitle}>
              Improve Your English Skills
            </Text>

            <Text style={styles.heroDescription}>
              Develop your reading comprehension and writing ability
              through simple lessons and practical exercises.
            </Text>

            <View style={styles.heroTag}>
              <Text style={styles.heroTagText}>
                LEARN • PRACTICE • IMPROVE
              </Text>
            </View>
          </View>

          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>Choose Your Activity</Text>
            <Text style={styles.sectionDescription}>
              Select a section to start learning.
            </Text>
          </View>

          <SectionCard
            subtitle="01 • COMPREHENSION"
            title="Reading Practice"
            description="Read passages, understand the meaning, and answer questions."
            color="#1687A5"
            background="#E8F6FA"
            icon={<BookOpen size={25} color="#1687A5" />}
            onPress={() => router.push('/reading-writing/reading')}
          />

          <SectionCard
            subtitle="02 • WRITING SKILLS"
            title="Writing Practice"
            description="Write sentences and paragraphs using guided topics."
            color="#7655C8"
            background="#F1EDFC"
            icon={<PenLine size={25} color="#7655C8" />}
            onPress={() => router.push('/reading-writing/writing')}
          />

          <SectionCard
            subtitle="03 • LEARNING GUIDE"
            title="Writing Tips"
            description="Learn useful techniques for clear and effective writing."
            color="#D88932"
            background="#FFF4E7"
            icon={<Lightbulb size={25} color="#D88932" />}
            onPress={() => router.push('/reading-writing/writing-tips')}
          />

          <View style={styles.bottomNote}>
            <Text style={styles.bottomTitle}>Keep Practising!</Text>
            <Text style={styles.bottomDescription}>
              A little practice every day can make your English stronger.
            </Text>
          </View>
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
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 30,
  },
  container: {
    width: '100%',
    maxWidth: 700,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 20,
  },
  hero: {
    backgroundColor: COLORS.primary,
    borderRadius: 22,
    padding: 22,
    marginBottom: 28,
  },
  heroIcon: {
    width: 54,
    height: 54,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 17,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
    lineHeight: 30,
  },
  heroDescription: {
    color: '#FFFFFF',
    opacity: 0.92,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 9,
  },
  heroTag: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.17)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 18,
  },
  heroTagText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  sectionHeading: {
    marginBottom: 15,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: '900',
  },
  sectionDescription: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 5,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 15,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000000',
    shadowOpacity: 0.035,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.99 }],
  },
  iconBox: {
    width: 53,
    height: 53,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContent: {
    flex: 1,
    marginLeft: 14,
    marginRight: 8,
  },
  cardSubtitle: {
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 5,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '800',
  },
  cardDescription: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },
  arrowBox: {
    width: 33,
    height: 33,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomNote: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
    marginTop: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  bottomTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '800',
  },
  bottomDescription: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 5,
  },
});
