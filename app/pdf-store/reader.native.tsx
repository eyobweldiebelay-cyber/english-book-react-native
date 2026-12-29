
import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
} from 'react-native';

import { useLocalSearchParams } from 'expo-router';
import { PdfView } from '@kishannareshpal/expo-pdf';

import AppHeader from '../../src/components/common/AppHeader';
import { safeGoBack } from '../../src/utils/navigation';

export default function PdfReaderNativeScreen() {
  const params = useLocalSearchParams<{
    uri?: string;
    title?: string;
  }>();

  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const pdfUri = Array.isArray(params.uri)
    ? params.uri[0]
    : params.uri;

  const bookTitle = Array.isArray(params.title)
    ? params.title[0]
    : params.title;

  return (
    <SafeAreaView style={styles.safe}>
      <AppHeader
        title="PDF Reader"
     
        onBack={() => safeGoBack()}
      />

      {pdfUri ? (
        <>
          <View style={styles.pageBar}>
            <Text style={styles.pageText}>
              Page {currentPage}
              {pageCount > 0 ? ` of ${pageCount}` : ''}
            </Text>
          </View>

          <View style={styles.viewer}>
            {loading && !error ? (
              <View style={styles.loading}>
                <ActivityIndicator size="large" color="#D94C43" />
                <Text style={styles.loadingText}>
                  Loading your book...
                </Text>
              </View>
            ) : null}

            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorTitle}>
                  Unable to open PDF
                </Text>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : (
              <PdfView
                style={styles.pdf}
                uri={pdfUri}
                fitMode="width"
                doubleTapToZoom
                pageGap={12}
                onLoadComplete={({ pageCount }) => {
                  setPageCount(pageCount);
                  setCurrentPage(1);
                  setLoading(false);
                }}
                onPageChanged={({ pageIndex }) => {
                  setCurrentPage(pageIndex + 1);
                }}
                onError={({ message }) => {
                  setError(message);
                  setLoading(false);
                }}
              />
            )}
          </View>
        </>
      ) : (
        <View style={styles.errorBox}>
          <Text style={styles.errorTitle}>PDF not found</Text>
          <Text style={styles.errorText}>
            Return to your PDF library and select a book.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  pageBar: {
    height: 42,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E8EAF0',
  },
  pageText: {
    color: '#454B5A',
    fontSize: 13,
    fontWeight: '700',
  },
  viewer: {
    flex: 1,
    backgroundColor: '#E8EAF0',
  },
  pdf: {
    flex: 1,
  },
  loading: {
    ...StyleSheet.absoluteFill,
    zIndex: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F6FA',
  },
  loadingText: {
    marginTop: 12,
    color: '#555D6E',
    fontSize: 14,
  },
  errorBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#D9433D',
  },
  errorText: {
    marginTop: 10,
    color: '#687080',
    textAlign: 'center',
    lineHeight: 22,
  },
});
