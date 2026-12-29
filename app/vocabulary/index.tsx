
import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
  useWindowDimensions,
} from 'react-native';

import { router } from 'expo-router';
import { safeGoBack } from '../../src/utils/navigation';

import {
  Apple,
  Repeat2,
  ArrowLeftRight,
  Plane,
  ChevronRight,
} from 'lucide-react-native';

const categories = [
  {
    id: 'food',
    title: 'Food',
    description: 'Learn food names and meanings',
    icon: Apple,
    color: '#E99A38',
    darkColor: '#B86B18',
    lightColor: '#FFF0DF',
  },
  {
    id: 'similarity',
    title: 'Similarity',
    description: 'Learn words with similar meanings',
    icon: Repeat2,
    color: '#4285D4',
    darkColor: '#245BA0',
    lightColor: '#E7F1FF',
  },
  {
    id: 'opposite',
    title: 'Opposite',
    description: 'Learn opposite words',
    icon: ArrowLeftRight,
    color: '#895BCB',
    darkColor: '#603A9D',
    lightColor: '#F0E9FF',
  },
  {
    id: 'travel',
    title: 'Travel',
    description: 'Explore travel vocabulary',
    icon: Plane,
    color: '#28A77A',
    darkColor: '#167A56',
    lightColor: '#E4F7EF',
  },
];

export default function VocabularyScreen() {
  const { width } = useWindowDimensions();

  const contentWidth = Math.min(width, 680);

  const columns = width >= 760 ? 3 : 2;
  const horizontalPadding = width >= 700 ? 18 : 14;
  const gap = width >= 700 ? 18 : 12;

  const availableWidth =
    contentWidth - horizontalPadding * 2;

  const itemWidth =
    (availableWidth - gap * (columns - 1)) / columns;

  const circleSize = Math.min(
    itemWidth * 0.78,
    width >= 700 ? 145 : 132
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={safeGoBack}
          hitSlop={10}
        >
          <Text style={styles.backIcon}>‹</Text>
        </Pressable>

        <View style={styles.headerHeading}>
          <Text style={styles.headerTitle}>
            English Vocabulary
          </Text>
          <Text style={styles.headerSubtitle}>
            BUILD YOUR VOCABULARY
          </Text>
        </View>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* INTRODUCTION */}
        <View style={styles.intro}>
          <Text style={styles.introTitle}>
            What would you like to learn?
          </Text>

          <Text style={styles.introDescription}>
            Choose a category and improve your English vocabulary.
          </Text>
        </View>

        {/* VOCABULARY CATEGORIES */}
        <View
          style={[
            styles.grid,
            {
              width: contentWidth,
              paddingHorizontal: horizontalPadding,
              columnGap: gap,
            },
          ]}
        >
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Pressable
                key={category.id}
                onPress={() =>
                  router.push(`/vocabulary/${category.id}` as any)
                }
                style={({ pressed }) => [
                  styles.module,
                  { width: itemWidth },
                  pressed && styles.modulePressed,
                ]}
              >
                {/* OUTER CIRCLE */}
                <View
                  style={[
                    styles.outerCircle,
                    {
                      width: circleSize + 14,
                      height: circleSize + 14,
                      backgroundColor: category.lightColor,
                      borderColor: `${category.color}45`,
                    },
                  ]}
                >
                  {/* MAIN CIRCLE */}
                  <View
                    style={[
                      styles.mainCircle,
                      {
                        width: circleSize,
                        height: circleSize,
                        backgroundColor: category.color,
                      },
                    ]}
                  >
                    <View style={styles.shine} />
                    <View style={styles.highlight} />

                    <View style={styles.iconContainer}>
                      <Icon
                        size={circleSize * 0.40}
                        color="#FFFFFF"
                        strokeWidth={1.9}
                      />
                    </View>

                    <View style={styles.bottomDot} />
                  </View>
                </View>

                {/* TITLE */}
                <Text style={styles.moduleTitle}>
                  {category.title}
                </Text>

                {/* DESCRIPTION */}
                <Text style={styles.moduleDescription}>
                  {category.description}
                </Text>

                {/* NAVIGATION INDICATOR */}
                <View
                  style={[
                    styles.indicator,
                    { backgroundColor: category.lightColor },
                  ]}
                >
                  <ChevronRight
                    size={16}
                    color={category.darkColor}
                    strokeWidth={2.5}
                  />
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <View style={styles.footerLine} />

          <Text style={styles.footerText}>
            Learn • Remember • Improve
          </Text>

          <View style={styles.footerLine} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFD',
  },

  // HEADER
  header: {
    height: 72,
    backgroundColor: '#D9433D',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 17,
    elevation: 4,
    shadowColor: '#000000',
    shadowOpacity: 0.13,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  backButton: {
    width: 42,
    height: 45,
    justifyContent: 'center',
  },

  backIcon: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '400',
  },

  headerHeading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },

  headerSubtitle: {
    color: '#FFE1DF',
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 1.8,
    marginTop: 3,
  },

  headerRight: {
    width: 42,
  },

  // SCROLL CONTENT
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingBottom: 20,
  },

  // INTRODUCTION
  intro: {
    width: '100%',
    maxWidth: 680,
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 14,
  },

  introTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#25283A',
    textAlign: 'center',
  },

  introDescription: {
    color: '#85899A',
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: 6,
  },

  // GRID
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    rowGap: 19,
    paddingTop: 5,
  },

  module: {
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  modulePressed: {
    opacity: 0.85,
    transform: [{ scale: 0.96 }],
  },

  // OUTER CIRCLE
  outerCircle: {
    borderRadius: 999,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000000',
    shadowOpacity: 0.10,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  // MAIN CIRCLE
  mainCircle: {
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    elevation: 3,
  },

  shine: {
    position: 'absolute',
    width: '55%',
    height: '23%',
    top: '9%',
    left: '12%',
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    opacity: 0.19,
    transform: [{ rotate: '-30deg' }],
  },

  highlight: {
    position: 'absolute',
    width: '25%',
    height: '25%',
    borderRadius: 999,
    top: '18%',
    right: '15%',
    backgroundColor: '#FFFFFF',
    opacity: 0.10,
  },

  iconContainer: {
    width: '70%',
    height: '70%',
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.20)',
  },

  bottomDot: {
    position: 'absolute',
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
    opacity: 0.6,
    bottom: '15%',
    left: '27%',
  },

  // LABELS
  moduleTitle: {
    color: '#292D3C',
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 9,
  },

  moduleDescription: {
    color: '#85899A',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 3,
  },

  indicator: {
    width: 25,
    height: 25,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },

  // FOOTER
  footer: {
    width: '100%',
    maxWidth: 500,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 23,
    paddingHorizontal: 22,
  },

  footerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E6EC',
  },

  footerText: {
    color: '#A0A2AE',
    fontSize: 10,
    fontWeight: '600',
    marginHorizontal: 12,
  },
});
