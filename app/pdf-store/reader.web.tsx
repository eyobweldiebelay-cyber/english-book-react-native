
import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import AppHeader from '../../src/components/common/AppHeader';
import { safeGoBack } from '../../src/utils/navigation';

export default function PdfReaderWebScreen() {
  const params = useLocalSearchParams<{ title?: string }>();

  return (
    <SafeAreaView style={styles.safe}>
      <AppHeader
        title="PDF Reader"
     
        onBack={() => safeGoBack()}
      />

      <View style={styles.content}>
        <Text style={styles.icon}>📚</Text>
        <Text style={styles.heading}>PDF Reader</Text>
        <Text style={styles.description}>
          Your PDF reader is being prepared.
        </Text>
        <Text style={styles.note}>
          Open the Android app to read your PDF books.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },
  icon: {
    fontSize: 55,
    marginBottom: 18,
  },
  heading: {
    fontSize: 23,
    fontWeight: '900',
    color: '#252B3A',
  },
  description: {
    fontSize: 14,
    color: '#777F90',
    textAlign: 'center',
    marginTop: 12,
  },
  note: {
    fontSize: 12,
    color: '#D9433D',
    textAlign: 'center',
    marginTop: 18,
  },
});
