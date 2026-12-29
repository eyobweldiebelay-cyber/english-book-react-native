
import React, { useEffect, useRef } from 'react';

import {
  Animated,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type AnimatedSplashProps = {
  onFinish: () => void;
};

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } =
  Dimensions.get('window');

const BOOK_WIDTH = Math.min(SCREEN_WIDTH * 0.76, 310);

const PARTICLES = [
  { left: '12%', top: '17%', size: 5, delay: 0 },
  { left: '82%', top: '20%', size: 4, delay: 350 },
  { left: '19%', top: '43%', size: 3, delay: 700 },
  { left: '88%', top: '48%', size: 5, delay: 200 },
  { left: '29%', top: '70%', size: 4, delay: 900 },
  { left: '75%', top: '76%', size: 3, delay: 500 },
  { left: '50%', top: '12%', size: 3, delay: 600 },
  { left: '8%', top: '83%', size: 4, delay: 300 },
];

export default function AnimatedSplash({
  onFinish,
}: AnimatedSplashProps) {
  const backgroundOpacity = useRef(new Animated.Value(0)).current;

  const bookOpacity = useRef(new Animated.Value(0)).current;
  const bookScale = useRef(new Animated.Value(0.65)).current;
  const bookLift = useRef(new Animated.Value(45)).current;

  const leftPage = useRef(new Animated.Value(0)).current;
  const rightPage = useRef(new Animated.Value(0)).current;

  const lightOpacity = useRef(new Animated.Value(0)).current;
  const lightScale = useRef(new Animated.Value(0.5)).current;

  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.65)).current;

  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleLift = useRef(new Animated.Value(25)).current;

  const subtitleOpacity = useRef(new Animated.Value(0)).current;
  const footerOpacity = useRef(new Animated.Value(0)).current;

  const exitOpacity = useRef(new Animated.Value(1)).current;

  const particles = useRef(
    PARTICLES.map(() => ({
      opacity: new Animated.Value(0.15),
      movement: new Animated.Value(0),
    }))
  ).current;

  useEffect(() => {
    const particleAnimations: Animated.CompositeAnimation[] = [];

    // Floating golden particles
    particles.forEach((particle, index) => {
      const animation = Animated.loop(
        Animated.sequence([
          Animated.delay(PARTICLES[index].delay),
          Animated.parallel([
            Animated.sequence([
              Animated.timing(particle.opacity, {
                toValue: 1,
                duration: 1100,
                useNativeDriver: false,
              }),
              Animated.timing(particle.opacity, {
                toValue: 0.15,
                duration: 1100,
                useNativeDriver: false,
              }),
            ]),
            Animated.sequence([
              Animated.timing(particle.movement, {
                toValue: -22,
                duration: 2200,
                useNativeDriver: false,
              }),
              Animated.timing(particle.movement, {
                toValue: 0,
                duration: 2200,
                useNativeDriver: false,
              }),
            ]),
          ]),
        ])
      );

      particleAnimations.push(animation);
      animation.start();
    });

    // Main launch animation
    Animated.sequence([
      Animated.timing(backgroundOpacity, {
        toValue: 1,
        duration: 650,
        useNativeDriver: false,
      }),

      Animated.parallel([
        Animated.timing(lightOpacity, {
          toValue: 0.9,
          duration: 900,
          useNativeDriver: false,
        }),
        Animated.spring(bookScale, {
          toValue: 1,
          speed: 1.1,
          bounciness: 5,
          useNativeDriver: false,
        }),
        Animated.timing(bookOpacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: false,
        }),
        Animated.timing(bookLift, {
          toValue: 0,
          duration: 1100,
          useNativeDriver: false,
        }),
      ]),

      // Open the book
      Animated.parallel([
        Animated.timing(leftPage, {
          toValue: 1,
          duration: 850,
          useNativeDriver: false,
        }),
        Animated.timing(rightPage, {
          toValue: 1,
          duration: 1100,
          useNativeDriver: false,
        }),
        Animated.timing(lightScale, {
          toValue: 1.25,
          duration: 1000,
          useNativeDriver: false,
        }),
      ]),

      // Reveal the app identity
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          speed: 1.2,
          bounciness: 8,
          useNativeDriver: false,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 650,
          useNativeDriver: false,
        }),
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 850,
          useNativeDriver: false,
        }),
        Animated.timing(titleLift, {
          toValue: 0,
          duration: 850,
          useNativeDriver: false,
        }),
      ]),

      Animated.parallel([
        Animated.timing(subtitleOpacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: false,
        }),
        Animated.timing(footerOpacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: false,
        }),
      ]),

      // Let the brand remain visible before Home appears
      Animated.delay(1700),

      Animated.timing(exitOpacity, {
        toValue: 0,
        duration: 650,
        useNativeDriver: false,
      }),
    ]).start(({ finished }) => {
      if (finished) {
        particleAnimations.forEach((animation) =>
          animation.stop()
        );

        onFinish();
      }
    });

    return () => {
      particleAnimations.forEach((animation) =>
        animation.stop()
      );
    };
  }, []);

  const leftPageRotation = leftPage.interpolate({
    inputRange: [0, 1],
    outputRange: ['-78deg', '0deg'],
  });

  const rightPageRotation = rightPage.interpolate({
    inputRange: [0, 1],
    outputRange: ['78deg', '0deg'],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: Animated.multiply(
            backgroundOpacity,
            exitOpacity
          ),
        },
      ]}
    >
      {/* CUSTOM BACKGROUND LIGHT */}
      <View style={styles.backgroundGlowTop} />
      <View style={styles.backgroundGlowBottom} />

      <View style={styles.backgroundRingOne} />
      <View style={styles.backgroundRingTwo} />
      <View style={styles.backgroundRingThree} />

      {/* DECORATIVE PARTICLES */}
      {PARTICLES.map((particle, index) => (
        <Animated.View
          key={index}
          style={[
            styles.particle,
            {
              left: particle.left as any,
              top: particle.top as any,
              width: particle.size,
              height: particle.size,
              opacity: particles[index].opacity,
              transform: [
                {
                  translateY: particles[index].movement,
                },
              ],
            },
          ]}
        />
      ))}

      {/* MAIN CONTENT */}
      <View style={styles.content}>
        <Animated.Text
          style={[
            styles.eyebrow,
            { opacity: logoOpacity },
          ]}
        >
          THE ART OF LEARNING
        </Animated.Text>

        {/* BOOK LIGHT */}
        <Animated.View
          style={[
            styles.bookLight,
            {
              opacity: lightOpacity,
              transform: [{ scale: lightScale }],
            },
          ]}
        />

        {/* 3D STYLE OPENING BOOK */}
        <Animated.View
          style={[
            styles.bookContainer,
            {
              opacity: bookOpacity,
              transform: [
                { scale: bookScale },
                { translateY: bookLift },
              ],
            },
          ]}
        >
          <View style={styles.bookShadow} />

          <View style={styles.bookBase}>
            {/* LEFT PAGE */}
            <Animated.View
              style={[
                styles.page,
                styles.leftPage,
                {
                  transform: [
                    { perspective: 900 },
                    { rotateY: leftPageRotation },
                  ],
                },
              ]}
            >
              <View style={styles.pageTopLine} />
              <Text style={styles.pageHeading}>Learn</Text>
              <View style={styles.pageLine} />
              <View style={styles.pageLineShort} />
              <View style={styles.pageLine} />
              <View style={styles.pageLineMedium} />
              <View style={styles.pageLine} />
              <Text style={styles.pageLetter}>A B C</Text>
            </Animated.View>

            {/* RIGHT PAGE */}
            <Animated.View
              style={[
                styles.page,
                styles.rightPage,
                {
                  transform: [
                    { perspective: 900 },
                    { rotateY: rightPageRotation },
                  ],
                },
              ]}
            >
              <View style={styles.pageTopLine} />
              <Text style={styles.pageHeading}>Grammar</Text>
              <View style={styles.pageLine} />
              <View style={styles.pageLineMedium} />
              <View style={styles.pageLine} />
              <View style={styles.pageLineShort} />
              <View style={styles.pageLine} />
              <Text style={styles.pageLetter}>Learn • Grow</Text>
            </Animated.View>

            <View style={styles.bookSpine} />
          </View>
        </Animated.View>

        {/* APP ICON */}
        <Animated.View
          style={[
            styles.logoFrame,
            {
              opacity: logoOpacity,
              transform: [{ scale: logoScale }],
            },
          ]}
        >
          <Image
            source={require('../../../assets/appicon.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </Animated.View>

        {/* APP NAME */}
        <Animated.View
          style={{
            opacity: titleOpacity,
            transform: [{ translateY: titleLift }],
            alignItems: 'center',
          }}
        >
          <Text style={styles.title}>ENGLISH</Text>
          <Text style={styles.titleGold}>GRAMMAR BOOK</Text>

          <View style={styles.titleDivider}>
            <View style={styles.dividerLine} />
            <View style={styles.dividerDiamond} />
            <View style={styles.dividerLine} />
          </View>
        </Animated.View>

        {/* SUBTITLE */}
        <Animated.Text
          style={[
            styles.subtitle,
            { opacity: subtitleOpacity },
          ]}
        >
          Learn with confidence. Grow with knowledge.
        </Animated.Text>
      </View>

      {/* FOOTER */}
      <Animated.View
        style={[
          styles.footer,
          { opacity: footerOpacity },
        ]}
      >
        <View style={styles.footerLine} />
        <Text style={styles.footerText}>
          YOUR JOURNEY TO BETTER ENGLISH STARTS HERE
        </Text>
        <Text style={styles.footerSmall}>
          READ  •  PRACTICE  •  IMPROVE
        </Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgb(21, 196, 67)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  backgroundGlowTop: {
    position: 'absolute',
    width: SCREEN_WIDTH * 1.1,
    height: SCREEN_WIDTH * 1.1,
    borderRadius: SCREEN_WIDTH,
    top: -SCREEN_WIDTH * 0.65,
    backgroundColor: '#163F69',
    opacity: 0.5,
  },

  backgroundGlowBottom: {
    position: 'absolute',
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH,
    borderRadius: SCREEN_WIDTH,
    bottom: -SCREEN_WIDTH * 0.65,
    backgroundColor: '#15375B',
    opacity: 0.42,
  },

  backgroundRingOne: {
    position: 'absolute',
    width: SCREEN_WIDTH * 0.9,
    height: SCREEN_WIDTH * 0.9,
    borderRadius: SCREEN_WIDTH,
    borderWidth: 1,
    borderColor: 'rgba(226, 183, 102, 0.09)',
  },

  backgroundRingTwo: {
    position: 'absolute',
    width: SCREEN_WIDTH * 1.2,
    height: SCREEN_WIDTH * 1.2,
    borderRadius: SCREEN_WIDTH,
    borderWidth: 1,
    borderColor: 'rgba(226, 183, 102, 0.06)',
  },

  backgroundRingThree: {
    position: 'absolute',
    width: SCREEN_WIDTH * 1.5,
    height: SCREEN_WIDTH * 1.5,
    borderRadius: SCREEN_WIDTH,
    borderWidth: 1,
    borderColor: 'rgba(226, 183, 102, 0.035)',
  },

  particle: {
    position: 'absolute',
    borderRadius: 20,
    backgroundColor: '#F7D58B',
    shadowColor: '#F7D58B',
    shadowOpacity: 0.9,
    shadowRadius: 8,
    elevation: 5,
  },

  content: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginTop: -SCREEN_HEIGHT * 0.025,
  },

  eyebrow: {
    color: '#D7B979',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 4,
    marginBottom: 24,
  },

  bookLight: {
    position: 'absolute',
    top: '19%',
    width: BOOK_WIDTH * 1.2,
    height: BOOK_WIDTH * 0.65,
    borderRadius: BOOK_WIDTH,
    backgroundColor: '#E9B85D',
    opacity: 0.4,
  },

  bookContainer: {
    width: BOOK_WIDTH,
    height: BOOK_WIDTH * 0.57,
    marginBottom: 35,
    justifyContent: 'center',
  },

  bookShadow: {
    position: 'absolute',
    bottom: -12,
    left: 12,
    right: 12,
    height: 22,
    borderRadius: 30,
    backgroundColor: '#000000',
    opacity: 0.45,
  },

  bookBase: {
    flexDirection: 'row',
    width: '100%',
    height: '100%',
    borderRadius: 9,
    overflow: 'hidden',
    backgroundColor: '#D9B978',
    borderBottomWidth: 5,
    borderBottomColor: '#9D7439',
  },

  page: {
    width: '50%',
    height: '100%',
    paddingHorizontal: 13,
    paddingTop: 16,
    backgroundColor: '#FFF6DF',
    justifyContent: 'flex-start',
    borderColor: '#E6D5B2',
  },

  leftPage: {
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 5,
    borderRightWidth: 0.5,
    alignItems: 'flex-start',
    transformOrigin: 'right',
  } as any,

  rightPage: {
    borderTopRightRadius: 8,
    borderBottomRightRadius: 5,
    borderLeftWidth: 0.5,
    alignItems: 'flex-start',
    transformOrigin: 'left',
  } as any,

  bookSpine: {
    position: 'absolute',
    width: 5,
    top: 0,
    bottom: 0,
    left: '50%',
    marginLeft: -2.5,
    backgroundColor: '#B68A4B',
    opacity: 0.8,
  },

  pageTopLine: {
    width: '75%',
    height: 3,
    borderRadius: 5,
    backgroundColor: '#D4B16C',
    marginBottom: 10,
  },

  pageHeading: {
    color: '#263B58',
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 10,
  },

  pageLine: {
    height: 2,
    width: '90%',
    backgroundColor: '#D8C9AA',
    marginBottom: 8,
    borderRadius: 5,
  },

  pageLineShort: {
    height: 2,
    width: '58%',
    backgroundColor: '#D8C9AA',
    marginBottom: 8,
    borderRadius: 5,
  },

  pageLineMedium: {
    height: 2,
    width: '72%',
    backgroundColor: '#D8C9AA',
    marginBottom: 8,
    borderRadius: 5,
  },

  pageLetter: {
    color: '#B38B4D',
    fontSize: 10,
    fontWeight: '800',
    marginTop: 2,
  },

  logoFrame: {
    width: 66,
    height: 66,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    padding: 5,
    marginBottom: 17,
    borderWidth: 2,
    borderColor: '#DDBB78',
    shadowColor: '#E9BE72',
    shadowOpacity: 0.45,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 0 },
    elevation: 10,
  },

  logo: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: 5,
    textAlign: 'center',
  },

  titleGold: {
    color: '#E8C47E',
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: 3,
    marginTop: 4,
    textAlign: 'center',
  },

  titleDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 17,
    gap: 10,
  },

  dividerLine: {
    width: 43,
    height: 1,
    backgroundColor: '#B9965A',
  },

  dividerDiamond: {
    width: 7,
    height: 7,
    backgroundColor: '#E8C47E',
    transform: [{ rotate: '45deg' }],
  },

  subtitle: {
    color: '#D5DFEC',
    fontSize: 12,
    letterSpacing: 0.7,
    textAlign: 'center',
    marginTop: 15,
  },

  footer: {
    position: 'absolute',
    bottom: 35,
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 15,
  },

  footerLine: {
    width: 38,
    height: 2,
    backgroundColor: '#D7B979',
    marginBottom: 13,
    borderRadius: 5,
  },

  footerText: {
    color: '#D7B979',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.7,
    textAlign: 'center',
  },

  footerSmall: {
    color: '#8FA3BB',
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 9,
  },
});