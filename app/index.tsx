
import React, { useState } from 'react';

import {
  View,
  Image,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Alert,
  useWindowDimensions,
  Share,
  Linking,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import {
  Menu,
  Bell,
  Search,
  X,
  ArrowUpRight,
  MoreVertical,
} from 'lucide-react-native';

import HomeDropdown from '../src/components/home/HomeDropdown';
import HomeSettings from '../src/components/home/HomeSettings';


// ==================================================
// HOME MODULES
// ==================================================

const modules = [
  {
    id: 'grammar',
    title: 'English',
    secondTitle: 'Grammar',
    description: 'Master grammar rules',
    image: require('../assets/icons/grammar.png'),
    color: '#E94F5D',
    dark: '#3475c9',
    light: '#FFF0F1',
    route: '/grammar',
  },
  {
    id: 'vocabulary',
    title: 'Vocabulary',
    secondTitle: 'Speaking',
    description: 'Grow your vocabulary',
    image: require('../assets/icons/vocbulray.png'),
    color: '#7656DC',
    dark: '#5938BB',
    light: '#F1EDFF',
    route: '/vocabulary',
  },
  {
    id: 'pdf',
    title: 'PDF Book',
    secondTitle: 'Store',
    description: 'Books at your fingertips',
    image: require('../assets/icons/pdf.png'),
    color: '#E58A43',
    dark: '#C66C2A',
    light: '#FFF3E8',
    route: '/pdf-store',
  },
  {
    id: 'reading',
    title: 'Reading',
    secondTitle: 'and Writing',
    description: 'Build reading skills',
    image: require('../assets/icons/write.png'),
    color: '#22A6C7',
    dark: '#1684A2',
    light: '#E9F8FC',
    route: '/reading-writing',
  },
  {
    id: 'tools',
    title: 'Smart',
    secondTitle: 'Tools',
    description: 'Learn with useful tools',
    image: require('../assets/icons/tool.png'),
    color: '#79AD3C',
    dark: '#568A25',
    light: '#F1F8E9',
    route: '/smart-tools',
  },
  {
    id: 'learn',
    title: 'Learn',
    secondTitle: 'More',
    description: 'Discover more knowledge',
    image: require('../assets/icons/girl.png'),
    color: '#D66B9B',
    dark: '#B44A7B',
    light: '#FCEEF5',
    route: '/learn-more',
  },
];

// ==================================================
// HOME SCREEN
// ==================================================

export default function HomeScreen() {
  const { width } = useWindowDimensions();

  const [searchVisible, setSearchVisible] = useState(false);
  const [searchText, setSearchText] = useState('');

  const [menuVisible, setMenuVisible] = useState(false);
  const [menuPosition, setMenuPosition] =
    useState<'left' | 'right'>('right');

  const [settingsVisible, setSettingsVisible] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] =
    useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // TWO CARDS PER ROW
  const horizontalPadding = 12;
  const gap = 12;

  const cardWidth =
    (width - horizontalPadding * 2 - gap) / 2;

  const cardHeight = 220;

  // SEARCH FILTERING
  const filteredModules = modules.filter((item) => {
    const name = `${item.title} ${item.secondTitle}`;

    return name
      .toLowerCase()
      .includes(searchText.trim().toLowerCase());
  });

  // MODULE NAVIGATION
  function openModule(route: string | null, title: string) {
    if (route) {
      router.push(route as any);
    } else {
      Alert.alert(title, 'This module is coming soon.');
    }
  }

  // SHARE APP
  async function shareApp() {
    try {
      await Share.share({
        message:
          'I am learning English with the English Grammar Learning App. Check it out!',
        title: 'Share English Grammar Learning App',
      });
    } catch {
      Alert.alert('Share App', 'Unable to open sharing panel.');
    }
  }

  // RATE APP
  async function rateApp() {
    const url =
      'https://play.google.com/store/search?q=English%20Grammar%20Learning&c=apps';

    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert('Rate App', 'Unable to open the app store.');
    }
  }

  // HELP AND FEEDBACK
  async function sendFeedback() {
    const url =
      'mailto:?subject=English%20Grammar%20Learning%20App%20Feedback';

    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(
        'Help & Feedback',
        'No email application is available.'
      );
    }
  }

  // QUICK MENU ACTIONS
  function handleMenuAction(action: string) {
    setMenuVisible(false);

    switch (action) {
      case 'notifications':
        Alert.alert(
          'Notifications',
          notificationsEnabled
            ? 'You are all caught up. No new notifications.'
            : 'Notifications are disabled. Enable them in Settings.'
        );
        break;

      case 'settings':
        setSettingsVisible(true);
        break;

      case 'rate':
        rateApp();
        break;

      case 'share':
        shareApp();
        break;

      case 'feedback':
        sendFeedback();
        break;

      case 'about':
        Alert.alert(
          'About App',
          'English Grammar Learning App\n\nLearn grammar, improve your vocabulary, practice your skills, and explore useful learning resources.\n\nVersion 1.0.0'
        );
        break;

      case 'privacy':
        Alert.alert(
          'Privacy Policy',
          'Your privacy matters to us. The complete privacy policy will be added when the official policy is available.'
        );
        break;

      default:
        Alert.alert(
          'Information',
          'This menu action is not available.'
        );
        break;
    }
  }

  return (
    <SafeAreaView
      style={styles.root}
      edges={['top', 'bottom']}
    >
     
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable
          style={styles.headerButton}
          onPress={() => {
            setMenuPosition('left');
            setMenuVisible(true);
          }}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Open left menu"
        >
          <Menu color="#FFFFFF" size={24} />
        </Pressable>

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>
            English Grammar
          </Text>

          <Text style={styles.headerSubtitle}>
            LEARNING APP
          </Text>
        </View>

        <Pressable
          style={styles.headerButton}
          onPress={() => handleMenuAction('notifications')}
          accessibilityRole="button"
          accessibilityLabel="Notifications"
        >
          <Bell color="#FFFFFF" size={21} />
        </Pressable>

        <View style={styles.points}>
          <Text style={styles.medal}>🏅</Text>
          <Text style={styles.pointsText}>605</Text>
        </View>

        <Pressable
          style={styles.headerButton}
          onPress={() => {
            setSearchVisible((value) => !value);
            setSearchText('');
          }}
          accessibilityRole="button"
          accessibilityLabel="Search modules"
        >
          {searchVisible ? (
            <X color="#FFFFFF" size={22} />
          ) : (
            <Search color="#FFFFFF" size={22} />
          )}
        </Pressable>

        <Pressable
          style={styles.headerButton}
          onPress={() => {
            setMenuPosition('right');
            setMenuVisible(true);
          }}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Open right menu"
        >
          <MoreVertical color="#FFFFFF" size={23} />
        </Pressable>
      </View>

      {/* SEARCH */}
      {searchVisible && (
        <View style={styles.searchBox}>
          <Search color="#777777" size={19} />

          <TextInput
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Find a learning module..."
            placeholderTextColor="#999999"
            style={styles.searchInput}
          />
        </View>
      )}

      {/* TWO-COLUMN HOME GRID */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
      >
        {filteredModules.length > 0 ? (
          filteredModules.map((item) => (
            <Pressable
              key={item.id}
              onPress={() =>
                openModule(
                  item.route,
                  `${item.title} ${item.secondTitle}`
                )
              }
              style={({ pressed }) => [
                styles.card,
                {
                  width: cardWidth,
                  height: cardHeight,
                  backgroundColor: item.light,
                  borderColor: item.color + '55',
                },
                pressed && styles.cardPressed,
              ]}
            >
              {/* DECORATIVE CIRCLES */}
              <View
                pointerEvents="none"
                style={[
                  styles.decorCircle,
                  { backgroundColor: item.color },
                ]}
              />

              <View
                pointerEvents="none"
                style={[
                  styles.decorSmallCircle,
                  { backgroundColor: item.color },
                ]}
              />

              {/* IMAGE */}
              <View
                style={[
                  styles.iconBadge,
                  {
                    borderColor: item.color,
                    shadowColor: item.dark,
                  },
                ]}
              >
                <Image
                  source={item.image}
                  style={styles.moduleIcon}
                  resizeMode="contain"
                />
              </View>

              {/* MODULE NAME */}
              <View style={styles.cardText}>
                <Text
                  style={[
                    styles.cardTitle,
                    { color: item.dark },
                  ]}
                >
                  {item.title}
                </Text>

                <Text
                  style={[
                    styles.cardSecondTitle,
                    { color: item.dark },
                  ]}
                >
                  {item.secondTitle}
                </Text>
              </View>

              {/* DESCRIPTION */}
              <Text
                style={styles.cardDescription}
                numberOfLines={2}
              >
                {item.description}
              </Text>

              {/* ARROW */}
              <View
                style={[
                  styles.arrowBadge,
                  { backgroundColor: item.color },
                ]}
              >
                <ArrowUpRight
                  size={19}
                  color="#FFFFFF"
                  strokeWidth={2.5}
                />
              </View>

              {/* BOTTOM ACCENT */}
              <View
                style={[
                  styles.cardAccent,
                  { backgroundColor: item.color },
                ]}
              />
            </Pressable>
          ))
        ) : (
          <Text style={styles.emptyText}>
            No learning modules found.
          </Text>
        )}
      </ScrollView>

      {/* QUICK MENU */}
      <HomeDropdown
        visible={menuVisible}
        position={menuPosition}
        onClose={() => setMenuVisible(false)}
        onSelect={handleMenuAction}
      />

      {/* SETTINGS */}
      <HomeSettings
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
        notificationsEnabled={notificationsEnabled}
        setNotificationsEnabled={setNotificationsEnabled}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
      />
    </SafeAreaView>
  );
}

// ==================================================
// STYLES
// ==================================================

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F8F9FC',
    position: 'relative',
    overflow: 'visible',
  },

  header: {
    height: 66,
    backgroundColor: 'rgb(70, 236, 64)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    elevation: 4,
    shadowColor: '#000000',
    shadowOpacity: 0.16,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    zIndex: 1,
  },

  headerButton: {
    width: 34,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitleContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

  headerSubtitle: {
    color: '#FFE1DF',
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginTop: 2,
  },

  points: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 2,
  },

  medal: {
    fontSize: 17,
  },

  pointsText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    marginLeft: 2,
  },

  searchBox: {
    height: 44,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 10,
    marginTop: 9,
    paddingHorizontal: 12,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    flexDirection: 'row',
    alignItems: 'center',
  },

  searchInput: {
    flex: 1,
    marginLeft: 9,
    color: '#333333',
    fontSize: 15,
  },

  content: {
    flex: 1,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    columnGap: 12,
    rowGap: 14,
    paddingHorizontal: 12,
    paddingTop: 14,
    paddingBottom: 25,
  },

  card: {
    borderWidth: 1.5,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 17,
    paddingHorizontal: 5,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#252525',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  decorCircle: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    top: -48,
    right: -35,
    opacity: 0.12,
  },

  decorSmallCircle: {
    position: 'absolute',
    width: 65,
    height: 65,
    borderRadius: 33,
    bottom: -32,
    left: -20,
    opacity: 0.1,
  },

  iconBadge: {
    width: 125,
    height: 125,
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 10,
    elevation: 3,
    shadowOpacity: 0.12,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  moduleIcon: {
    width: 115,
    height: 115,
  },

  cardText: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardTitle: {
    fontSize: 19,
    fontWeight: '900',
    textAlign: 'center',
  },

  cardSecondTitle: {
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 3,
  },

  cardDescription: {
    color: '#555D6E',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 7,
    paddingHorizontal: 4,
  },

  arrowBadge: {
    width: 32,
    height: 32,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 10,
    right: 10,
  },

  cardAccent: {
    height: 5,
    width: '45%',
    borderRadius: 5,
    position: 'absolute',
    bottom: 0,
    alignSelf: 'center',
  },

  cardPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.97 }],
  },

  emptyText: {
    width: '100%',
    textAlign: 'center',
    padding: 25,
    color: '#777777',
    fontSize: 16,
  },
});
