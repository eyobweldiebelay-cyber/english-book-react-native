
import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Pressable,
  Switch,
} from 'react-native';

import {
  Bell,
  Settings,
  Volume2,
  X,
} from 'lucide-react-native';

type HomeSettingsProps = {
  visible: boolean;
  onClose: () => void;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (value: boolean) => void;
  soundEnabled: boolean;
  setSoundEnabled: (value: boolean) => void;
};

export default function HomeSettings({
  visible,
  onClose,
  notificationsEnabled,
  setNotificationsEnabled,
  soundEnabled,
  setSoundEnabled,
}: HomeSettingsProps) {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      presentationStyle="overFullScreen"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable
          style={styles.backdrop}
          onPress={onClose}
        />

        <View style={styles.panel}>
          <View style={styles.header}>
            <View style={styles.headingIcon}>
              <Settings size={22} color="#D9433D" />
            </View>

            <View style={styles.headingText}>
              <Text style={styles.title}>Settings</Text>
              <Text style={styles.subtitle}>
                Customize your learning experience
              </Text>
            </View>

            <Pressable
              style={styles.closeButton}
              onPress={onClose}
            >
              <X size={20} color="#666A78" />
            </Pressable>
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingIcon}>
              <Bell size={21} color="#E94F5D" />
            </View>

            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>
                Notifications
              </Text>
              <Text style={styles.description}>
                Notification preferences
              </Text>
            </View>

            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{
                false: '#D5D7DE',
                true: '#ECA09D',
              }}
              thumbColor={
                notificationsEnabled ? '#D9433D' : '#FFFFFF'
              }
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingIcon}>
              <Volume2 size={21} color="#7656DC" />
            </View>

            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>Sound</Text>
              <Text style={styles.description}>
                Sound preferences
              </Text>
            </View>

            <Switch
              value={soundEnabled}
              onValueChange={setSoundEnabled}
              trackColor={{
                false: '#D5D7DE',
                true: '#B8A8EF',
              }}
              thumbColor={
                soundEnabled ? '#7656DC' : '#FFFFFF'
              }
            />
          </View>

          <Pressable
            style={styles.doneButton}
            onPress={onClose}
          >
            <Text style={styles.doneText}>Done</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(20,22,32,0.4)',
  },

  panel: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 23,
    borderTopRightRadius: 23,
    paddingHorizontal: 22,
    paddingTop: 23,
    paddingBottom: 35,
    elevation: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },

  headingIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#FFF0EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  headingText: {
    flex: 1,
  },

  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#292D3C',
  },

  subtitle: {
    color: '#9295A3',
    fontSize: 10,
    marginTop: 3,
  },

  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: '#F3F4F7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  settingRow: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F1F4',
  },

  settingIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#F5F5F8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  settingText: {
    flex: 1,
  },

  settingTitle: {
    color: '#303344',
    fontSize: 13,
    fontWeight: '700',
  },

  description: {
    color: '#9295A3',
    fontSize: 10,
    marginTop: 4,
  },

  doneButton: {
    height: 48,
    backgroundColor: '#D9433D',
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },

  doneText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
