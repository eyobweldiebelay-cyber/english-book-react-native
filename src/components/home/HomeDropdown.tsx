
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';

import {
  Bell,
  Settings,
  Star,
  Share2,
  MessageCircle,
  Info,
  ShieldCheck,
  ChevronRight,
  X,
} from 'lucide-react-native';

type HomeDropdownProps = {
  visible: boolean;
  position: 'left' | 'right';
  onClose: () => void;
  onSelect: (action: string) => void;
};

const menuItems = [
  {
    id: 'notifications',
    title: 'Notifications',
    description: 'View your notifications',
    icon: Bell,
  },
  {
    id: 'settings',
    title: 'Settings',
    description: 'Manage app preferences',
    icon: Settings,
  },
  {
    id: 'rate',
    title: 'Rate App',
    description: 'Rate our learning app',
    icon: Star,
  },
  {
    id: 'share',
    title: 'Share App',
    description: 'Share with your friends',
    icon: Share2,
  },
  {
    id: 'feedback',
    title: 'Help & Feedback',
    description: 'Send us your feedback',
    icon: MessageCircle,
  },
  {
    id: 'about',
    title: 'About App',
    description: 'Learn about this application',
    icon: Info,
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    description: 'Read our privacy information',
    icon: ShieldCheck,
  },
];

export default function HomeDropdown({
  visible,
  position,
  onClose,
  onSelect,
}: HomeDropdownProps) {
  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <Pressable
        style={styles.backdrop}
        onPress={onClose}
      />

      {/* Menu opens according to the clicked button */}
      <View
        style={[
          styles.menuContainer,
          position === 'left'
            ? styles.menuLeft
            : styles.menuRight,
        ]}
      >
        {/* Header */}
        <View style={styles.menuHeader}>
          <View>
            <Text style={styles.heading}>Quick Menu</Text>
            <Text style={styles.subheading}>
              English Grammar Learning App
            </Text>
          </View>

          <Pressable
            onPress={onClose}
            style={styles.closeButton}
          >
            <X size={20} color="#666666" />
          </Pressable>
        </View>

        <View style={styles.divider} />

        {/* Menu items */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={styles.menuList}
        >
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <Pressable
                key={item.id}
                onPress={() => onSelect(item.id)}
                style={({ pressed }) => [
                  styles.menuItem,
                  pressed && styles.menuItemPressed,
                ]}
              >
                <View style={styles.iconContainer}>
                  <Icon
                    size={20}
                    color="#D9433D"
                    strokeWidth={2}
                  />
                </View>

                <View style={styles.itemText}>
                  <Text style={styles.itemTitle}>
                    {item.title}
                  </Text>

                  <Text style={styles.itemDescription}>
                    {item.description}
                  </Text>
                </View>

                <ChevronRight
                  size={18}
                  color="#AAAAAA"
                />
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Learning made simple
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
    elevation: 1000,
  },

  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },

  menuContainer: {
    position: 'absolute',
    top: 72,
    width: 285,
    maxWidth: '90%',
    maxHeight: '85%',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingTop: 14,
    paddingBottom: 8,
    elevation: 25,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },

  // Hamburger menu: LEFT side
  menuLeft: {
    left: 10,
    right: undefined,
  },

  // Three-dot menu: RIGHT side
  menuRight: {
    right: 10,
    left: undefined,
  },

  menuHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
    paddingBottom: 12,
  },

  heading: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222222',
  },

  subheading: {
    fontSize: 11,
    color: '#888888',
    marginTop: 4,
  },

  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginBottom: 8,
  },

  menuList: {
    maxHeight: 430,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 5,
    borderRadius: 10,
  },

  menuItemPressed: {
    backgroundColor: '#FFF1F0',
  },

  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#FFF1F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  itemText: {
    flex: 1,
  },

  itemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
  },

  itemDescription: {
    fontSize: 11,
    color: '#999999',
    marginTop: 3,
  },

  footer: {
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    paddingTop: 10,
    marginTop: 5,
    alignItems: 'center',
  },

  footerText: {
    fontSize: 11,
    color: '#AAAAAA',
  },
});
