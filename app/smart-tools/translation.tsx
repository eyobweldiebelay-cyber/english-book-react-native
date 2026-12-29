
import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

import {
  ArrowLeft,
  ArrowLeftRight,
  Languages,
  Copy,
  Trash2,
  Check,
  Sparkles,
  BookOpen,
  Volume2,
  MessageCircle,
} from 'lucide-react-native';

import * as Clipboard from 'expo-clipboard';
import { safeGoBack } from '../../src/utils/navigation';

const API_URL =
  process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000';

export default function TranslationScreen() {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLanguage, setSourceLanguage] = useState('en');
  const [targetLanguage, setTargetLanguage] = useState('am');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const translateText = async () => {
    if (!inputText.trim()) {
      setError('Please enter a word or sentence first.');
      return;
    }

    setLoading(true);
    setError('');
    setTranslatedText('');

    try {
      const response = await fetch(`${API_URL}/api/translate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: inputText.trim(),
          source: sourceLanguage,
          target: targetLanguage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Translation failed.');
      }

      if (!data.translatedText) {
        throw new Error('No translation was returned.');
      }

      setTranslatedText(data.translatedText);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to the translation server.'
      );
    } finally {
      setLoading(false);
    }
  };

  const switchLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
    setInputText(translatedText || inputText);
    setTranslatedText('');
    setError('');
  };

  const clearText = () => {
    setInputText('');
    setTranslatedText('');
    setError('');
    setCopied(false);
  };

  const copyTranslation = async () => {
    if (!translatedText) return;
    await Clipboard.setStringAsync(translatedText);
    setCopied(true);
  };

  const examples = [
    { text: 'Good morning', color: '#EAF4FF', icon: '☀️' },
    { text: 'How are you?', color: '#F3ECFF', icon: '💬' },
    { text: 'Thank you very much', color: '#E9F8F0', icon: '💚' },
    { text: 'I am learning English.', color: '#FFF2E8', icon: '📚' },
  ];

  return (
    <View style={styles.screen}>
      <StatusBar
        style="light"
 
      />

      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => safeGoBack()}
          >
            <ArrowLeft size={24} color="#FFFFFF" />
          </Pressable>

          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Translation </Text>
            <Text style={styles.headerSubtitle}>
              YOUR LEARNING SPACE
            </Text>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          {/* INTRODUCTION */}
          <View style={styles.intro}>
            <View style={styles.introIcon}>
              <Languages size={28} color="#D94355" />
            </View>

            <View style={styles.introText}>
              <Text style={styles.title}>Smart Translator</Text>
              <Text style={styles.subtitle}>
                Understand words. Connect languages.
              </Text>
            </View>
          </View>

          {/* LANGUAGE SELECTOR */}
          <View style={styles.languageCard}>
            <View style={styles.languageSide}>
              <Text style={styles.languageLabel}>TRANSLATE FROM</Text>
              <View style={styles.languageRow}>
                <View style={styles.flagCircle}>
                  <Text style={styles.flag}>🇬🇧</Text>
                </View>
                <View>
                  <Text style={styles.languageName}>
                    {sourceLanguage === 'en' ? 'English' : 'Amharic'}
                  </Text>
                  <Text style={styles.languageCode}>
                    {sourceLanguage.toUpperCase()}
                  </Text>
                </View>
              </View>
            </View>

            <Pressable
              onPress={switchLanguages}
              style={styles.swapButton}
            >
              <ArrowLeftRight size={22} color="#FFFFFF" />
            </Pressable>

            <View style={styles.languageSide}>
              <Text style={styles.languageLabel}>TRANSLATE TO</Text>
              <View style={styles.languageRow}>
                <View style={styles.flagCircle}>
                  <Text style={styles.flag}>🇪🇹</Text>
                </View>
                <View>
                  <Text style={styles.languageName}>
                    {targetLanguage === 'am' ? 'Amharic' : 'English'}
                  </Text>
                  <Text style={styles.languageCode}>
                    {targetLanguage.toUpperCase()}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* INPUT CARD */}
          <View style={styles.inputCard}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <BookOpen size={19} color="#D94355" />
                <Text style={styles.sectionTitle}>Your text</Text>
              </View>

              <Pressable
                style={styles.clearButton}
                onPress={clearText}
              >
                <Trash2 size={16} color="#999999" />
                <Text style={styles.clearText}>Clear</Text>
              </Pressable>
            </View>

            <TextInput
              value={inputText}
              onChangeText={(value) => {
                setInputText(value);
                setError('');
              }}
              placeholder="Write something to translate..."
              placeholderTextColor="#A6A6A6"
              multiline
              maxLength={5000}
              textAlignVertical="top"
              style={styles.textInput}
            />

            <View style={styles.inputBottom}>
              <Text style={styles.inputHint}>
                Word • Phrase • Sentence • Paragraph
              </Text>
              <Text style={styles.count}>
                {inputText.length}/5000
              </Text>
            </View>

            <Pressable
              onPress={translateText}
              disabled={loading}
              style={[
                styles.translateButton,
                loading && styles.loadingButton,
              ]}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Sparkles size={20} color="#FFFFFF" />
                  <Text style={styles.translateButtonText}>
                    Translate Now
                  </Text>
                  <ArrowLeftRight size={19} color="#FFFFFF" />
                </>
              )}
            </Pressable>
          </View>

          {/* ERROR */}
          {error ? (
            <View style={styles.errorCard}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {/* RESULT */}
          {translatedText ? (
            <View style={styles.resultCard}>
              <View style={styles.resultTop}>
                <View style={styles.resultTitleRow}>
                  <View style={styles.resultIcon}>
                    <Check size={19} color="#FFFFFF" />
                  </View>
                  <View>
                    <Text style={styles.resultTitle}>Translation</Text>
                    <Text style={styles.resultSubtitle}>
                      Your translated text
                    </Text>
                  </View>
                </View>

                <Pressable
                  style={styles.copyButton}
                  onPress={copyTranslation}
                >
                  {copied ? (
                    <Check size={18} color="#15945B" />
                  ) : (
                    <Copy size={18} color="#15945B" />
                  )}
                  <Text style={styles.copyText}>
                    {copied ? 'Copied' : 'Copy'}
                  </Text>
                </Pressable>
              </View>

              <Text style={styles.resultText}>
                {translatedText}
              </Text>

              <View style={styles.resultBottom}>
                <Text style={styles.resultLanguage}>
                  {targetLanguage === 'am' ? 'AMHARIC' : 'ENGLISH'}
                </Text>
                <Volume2 size={19} color="#15945B" />
              </View>
            </View>
          ) : null}

          {/* EXAMPLES */}
          <View style={styles.examplesSection}>
            <View style={styles.examplesHeader}>
              <View style={styles.examplesIcon}>
                <MessageCircle size={19} color="#D94355" />
              </View>
              <View>
                <Text style={styles.examplesTitle}>Quick examples</Text>
                <Text style={styles.examplesSubtitle}>
                  Tap any example to try it.
                </Text>
              </View>
            </View>

            <View style={styles.examplesGrid}>
              {examples.map((item, index) => (
                <Pressable
                  key={index}
                  style={[
                    styles.exampleCard,
                    { backgroundColor: item.color },
                  ]}
                  onPress={() => {
                    setInputText(item.text);
                    setTranslatedText('');
                    setError('');
                  }}
                >
                  <Text style={styles.exampleEmoji}>{item.icon}</Text>
                  <Text style={styles.exampleText}>{item.text}</Text>
                  <Text style={styles.exampleArrow}>→</Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* FOOTER */}
          <View style={styles.footer}>
            <Sparkles size={15} color="#D94355" />
            <Text style={styles.footerText}>
              Learn a new word every day!
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  keyboard: {
    flex: 1,
  },

  header: {
    height: 105,
    backgroundColor: 'rgb(9, 99, 151)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  backButton: {
    position: 'absolute',
    left: 17,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    padding: 8,
  },

  headerCenter: {
    alignItems: 'center',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },

  headerSubtitle: {
    color: '#FFE4E8',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginTop: 5,
  },

  scrollContent: {
    padding: 17,
    paddingBottom: 35,
  },

  intro: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  introIcon: {
    width: 53,
    height: 53,
    borderRadius: 17,
    backgroundColor: '#FFE8EB',
    justifyContent: 'center',
    alignItems: 'center',
  },

  introText: {
    marginLeft: 12,
  },

  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#222638',
  },

  subtitle: {
    fontSize: 12,
    color: '#858A99',
    marginTop: 4,
  },

  languageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
    elevation: 3,
  },

  languageSide: {
    flex: 1,
  },

  languageLabel: {
    color: '#A0A3AD',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 0.8,
    marginBottom: 11,
  },

  languageRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  flagCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F3F3F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 7,
  },

  flag: {
    fontSize: 17,
  },

  languageName: {
    color: '#25283A',
    fontSize: 13,
    fontWeight: 'bold',
  },

  languageCode: {
    color: '#999DA9',
    fontSize: 10,
    marginTop: 3,
  },

  swapButton: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: 'rgb(158, 186, 33)',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
  },

  inputCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 17,
    marginBottom: 17,
    elevation: 3,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  sectionTitle: {
    color: '#25283A',
    fontSize: 16,
    fontWeight: 'bold',
  },

  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    padding: 5,
  },

  clearText: {
    color: '#999999',
    fontSize: 12,
  },

  textInput: {
    backgroundColor: '#F7F8FB',
    borderRadius: 14,
    padding: 15,
    minHeight: 145,
    maxHeight: 230,
    color: '#25283A',
    fontSize: 15,
    lineHeight: 24,
  },

  inputBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 11,
  },

  inputHint: {
    color: '#A1A4AF',
    fontSize: 10,
  },

  count: {
    color: '#A1A4AF',
    fontSize: 10,
  },

  translateButton: {
    height: 54,
    borderRadius: 15,
    backgroundColor: '#23dc35',
    marginTop: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    elevation: 3,
  },

  loadingButton: {
    opacity: 0.7,
  },

  translateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  errorCard: {
    backgroundColor: '#FDEBEC',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },

  errorText: {
    color: '#C62828',
    fontSize: 13,
  },

  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 17,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#D9F0E3',
    elevation: 3,
  },

  resultTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  resultTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  resultIcon: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#20A36B',
    alignItems: 'center',
    justifyContent: 'center',
  },

  resultTitle: {
    color: '#25283A',
    fontSize: 15,
    fontWeight: 'bold',
  },

  resultSubtitle: {
    color: '#A0A3AD',
    fontSize: 10,
    marginTop: 3,
  },

  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#EAF8F0',
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 9,
  },

  copyText: {
    color: '#15945B',
    fontSize: 12,
    fontWeight: 'bold',
  },

  resultText: {
    color: '#25283A',
    fontSize: 20,
    lineHeight: 33,
    marginTop: 20,
  },

  resultBottom: {
    borderTopWidth: 1,
    borderTopColor: '#EDF0F2',
    paddingTop: 13,
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  resultLanguage: {
    color: '#15945B',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  examplesSection: {
    marginTop: 5,
  },

  examplesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    gap: 10,
  },

  examplesIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#FFE8EB',
    alignItems: 'center',
    justifyContent: 'center',
  },

  examplesTitle: {
    color: '#25283A',
    fontSize: 16,
    fontWeight: 'bold',
  },

  examplesSubtitle: {
    color: '#969AA6',
    fontSize: 11,
    marginTop: 3,
  },

  examplesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },

  exampleCard: {
    width: '48%',
    minHeight: 100,
    borderRadius: 15,
    padding: 12,
    justifyContent: 'space-between',
  },

  exampleEmoji: {
    fontSize: 20,
  },

  exampleText: {
    color: '#343649',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 10,
  },

  exampleArrow: {
    color: '#777888',
    fontSize: 16,
    textAlign: 'right',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
    marginTop: 25,
  },

  footerText: {
    color: '#969AA6',
    fontSize: 11,
  },
});
