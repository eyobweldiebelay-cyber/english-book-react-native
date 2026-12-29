import React, { useState } from 'react';

import {
  View,
  StyleSheet,
} from 'react-native';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import AnimatedSplash from '../src/components/common/AnimatedSplash';

export default function RootLayout() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <View style={styles.root}>
      <StatusBar
        style={showSplash ? 'light' : 'dark'}
      />

      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: '#F5F6FA',
          },
        }}
      />

      {showSplash && (
        <View style={styles.splashOverlay}>
          <AnimatedSplash
            onFinish={() => setShowSplash(false)}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#07152E',
  },

  splashOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 99999,
    elevation: 999,
    backgroundColor: '#07152E',
  },
});