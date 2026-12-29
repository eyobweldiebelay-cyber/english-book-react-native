import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';

export default function RouteScreen() {
  // Safely return to the previous screen.
  // If there is no previous screen, return to Home.
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={handleBack}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>

      <Text style={styles.title}>Student Profile</Text>

      <Text style={styles.description}>
        This section is ready for development.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    padding: 24,
    justifyContent: 'center',
  },
  back: {
    color: '#C9423B',
    fontSize: 16,
    marginBottom: 25,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#202938',
  },
  description: {
    fontSize: 15,
    color: '#778194',
    marginTop: 10,
  },
});