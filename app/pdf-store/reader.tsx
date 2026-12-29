
import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import AppHeader from '../../src/components/common/AppHeader';
import { safeGoBack } from '../../src/utils/navigation';

export default function PdfReaderScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <AppHeader
        title="PDF Reader"
       onBack={() => safeGoBack()}
      />

      <View style={styles.content}>
        <Text style={styles.icon}>📚</Text>
        <Text style={styles.title}>PDF Reader</Text>
        <Text style={styles.message}>
          Please open this book using the platform-specific reader.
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
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  icon: {
    fontSize: 50,
    marginBottom: 15,
  },
  title: {
    fontSize: 23,
    fontWeight: '800',
    color: '#252B3A',
  },
  message: {
    marginTop: 12,
    textAlign: 'center',
    color: '#777F90',
    lineHeight: 22,
  },
});
