
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  SafeAreaView,
  useWindowDimensions,
} from 'react-native';

import { router } from 'expo-router';

import {
  ArrowLeft,
  BookOpen,
  Languages,
  SpellCheck,
  TextCursorInput,
  Search,
  ChevronRight,
  Lightbulb,
  MessageCircle,
  PenLine,
} from 'lucide-react-native';

const COLORS = {
  primary: 'rgb(25, 71, 224)',
  background: '#F4F6FA',
  dark: '#202939',
  muted: '#7B8494',
};

const TOOLS = [
  {
    id: 'grammar',
    title: 'Grammar Checker',
    description: 'Check grammar and improve your sentences.',
    icon: SpellCheck,
    color: '#2878D0',
    background: '#EAF3FF',
  },
  {
    id: 'vocabulary',
    title: 'Vocabulary Builder',
    description: 'Discover new words and their meanings.',
    icon: BookOpen,
    color: '#8A58C8',
    background: '#F3ECFC',
  },
  {
    id: 'sentence',
    title: 'Sentence Builder',
    description: 'Practice creating correct English sentences.',
    icon: TextCursorInput,
    color: '#159B82',
    background: '#E6F7F2',
  },
  {
    id: 'dictionary',
    title: 'Dictionary',
    description: 'Find definitions and example sentences.',
    icon: Search,
    color: '#D18A20',
    background: '#FFF5E4',
  },
  {
    id: 'translation',
    title: 'Translation Tool',
    description: 'Understand words in another language.',
    icon: Languages,
    color: '#D65B86',
    background: '#FCEEF3',
  },
  {
    id: 'writing',
    title: 'Writing Assistant',
    description: 'Improve sentence clarity and writing style.',
    icon: PenLine,
    color: '#5367CB',
    background: '#EDF0FF',
  },
];

export default function SmartToolsScreen() {
  const { width } = useWindowDimensions();

  // Calculate card width from the available screen width.
  const horizontalPadding = 18;
  const cardGap = 12;
  const availableWidth = Math.min(width, 750) - horizontalPadding * 2;
  const cardWidth = (availableWidth - cardGap) / 2;

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={goBack} style={styles.backButton}>
          <ArrowLeft size={23} color="#FFFFFF" />
        </Pressable>

        <Text style={styles.headerTitle}>
          Smart Learning Tools
        </Text>

        <View style={styles.headerSpace} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.container}>

          {/* Section Heading */}
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>
                Explore Smart Tools
              </Text>

              <Text style={styles.sectionSubtitle}>
                Choose a tool to improve your English
              </Text>
            </View>

            <View style={styles.countBadge}>
              <Text style={styles.countText}>06 TOOLS</Text>
            </View>
          </View>

          {/* Two-column Tool Cards */}
          <View style={styles.toolsGrid}>
            {TOOLS.map((tool, index) => {
              const Icon = tool.icon;

              return (
                <Pressable
                  key={tool.id}
                  onPress={() =>
                    router.push(`/smart-tools/${tool.id}` as any)
                  }
                  style={({ pressed }) => [
                    styles.toolCard,
                    { width: cardWidth },
                    pressed && styles.cardPressed,
                  ]}
                >
                  <View style={styles.toolCardTop}>
                    <View
                      style={[
                        styles.toolIcon,
                        { backgroundColor: tool.background },
                      ]}
                    >
                      <Icon size={27} color={tool.color} />
                    </View>

                    <Text style={styles.toolNumber}>
                      0{index + 1}
                    </Text>
                  </View>

                  <Text style={styles.toolTitle}>
                    {tool.title}
                  </Text>

                  <Text style={styles.toolDescription}>
                    {tool.description}
                  </Text>

                  <View style={styles.toolDivider} />

                  <View style={styles.toolAction}>
                    <Text
                      style={[
                        styles.exploreText,
                        { color: tool.color },
                      ]}
                    >
                      Explore Tool
                    </Text>

                    <ChevronRight
                      size={18}
                      color={tool.color}
                    />
                  </View>
                </Pressable>
              );
            })}
          </View>

          {/* Learning Tip Card */}
          <View style={styles.tipCard}>
            <View style={styles.tipIcon}>
              <Lightbulb size={25} color="#D18A20" />
            </View>

            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>
                Daily Learning Tip
              </Text>

              <Text style={styles.tipDescription}>
                Practice a little every day. Check your
                mistakes, learn new words, and build
                confidence in English.
              </Text>
            </View>
          </View>

          {/* Bottom Card */}
          <View style={styles.bottomCard}>
            <MessageCircle size={20} color="#5367CB" />

            <Text style={styles.bottomText}>
              Keep learning. Keep improving.
            </Text>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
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
    alignItems: 'center',
    justifyContent: 'center',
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

  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  sectionTitle: {
    color: COLORS.dark,
    fontSize: 21,
    fontWeight: '900',
  },

  sectionSubtitle: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 5,
  },

  countBadge: {
    backgroundColor: '#E9EDF8',
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 10,
  },

  countText: {
    color: '#5367A0',
    fontSize: 10,
    fontWeight: '900',
  },

  toolsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 13,
  },

  toolCard: {
    minHeight: 205,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E9ECF2',
    elevation: 3,
    shadowColor: '#202939',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  toolCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  toolIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  toolNumber: {
    color: '#B8BFCC',
    fontSize: 12,
    fontWeight: '900',
  },

  toolTitle: {
    color: COLORS.dark,
    fontSize: 15,
    fontWeight: '900',
    lineHeight: 21,
  },

  toolDescription: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
    flex: 1,
  },

  toolDivider: {
    height: 1,
    backgroundColor: '#EEF0F4',
    marginTop: 13,
    marginBottom: 11,
  },

  toolAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  exploreText: {
    fontSize: 12,
    fontWeight: '900',
  },

  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF8E9',
    borderRadius: 19,
    padding: 17,
    marginTop: 25,
    borderWidth: 1,
    borderColor: '#F5E9CF',
  },

  tipIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#FFEDC9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },

  tipContent: {
    flex: 1,
  },

  tipTitle: {
    color: '#94651B',
    fontSize: 16,
    fontWeight: '900',
  },

  tipDescription: {
    color: '#806B4A',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 6,
  },

  bottomCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 16,
    marginTop: 19,
    borderWidth: 1,
    borderColor: '#E9ECF2',
  },

  bottomText: {
    color: '#5367CB',
    fontSize: 13,
    fontWeight: '800',
  },

  cardPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }],
  },
});
