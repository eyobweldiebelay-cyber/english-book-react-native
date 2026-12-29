
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  router,
} from 'expo-router';

import * as DocumentPicker from 'expo-document-picker';

import {
  Directory,
  File,
  Paths,
} from 'expo-file-system';

import {
  BookOpen,
  FilePlus2,
  FileText,
  Search,
  Trash2,
  ChevronRight,
} from 'lucide-react-native';

import AppHeader from '../../src/components/common/AppHeader';
import { safeGoBack } from '../../src/utils/navigation';

// PDF book information.
type PdfBook = {
  id: string;
  name: string;
  uri: string;
  size: number;
};

// PDF storage directory.
const pdfFolder = new Directory(
  Paths.document,
  'pdf-books'
);

const catalogFile = new File(
  pdfFolder,
  'library.json'
);

export default function PdfStoreScreen() {
  const [books, setBooks] = useState<PdfBook[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  // Prepare PDF folder.
  const prepareFolder = () => {
    if (Platform.OS === 'web') return;

    if (!pdfFolder.exists) {
      pdfFolder.create({
        idempotent: true,
        intermediates: true,
      });
    }
  };

  // Save PDF library.
  const saveLibrary = async (
    updatedBooks: PdfBook[]
  ) => {
    if (Platform.OS === 'web') {
      setBooks(updatedBooks);
      return;
    }

    await catalogFile.write(
      JSON.stringify(updatedBooks)
    );

    setBooks(updatedBooks);
  };

  // Load saved PDF books.
  const loadLibrary = useCallback(async () => {
    try {
      if (Platform.OS === 'web') {
        setBooks([]);
        return;
      }

      prepareFolder();

      if (catalogFile.exists) {
        const savedData = await catalogFile.text();

        const savedBooks: PdfBook[] =
          JSON.parse(savedData);

        setBooks(savedBooks);
      }
    } catch (error) {
      console.error(
        'Could not load PDF library:',
        error
      );

      Alert.alert(
        'Library Error',
        'Could not load your saved PDF books.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLibrary();
  }, [loadLibrary]);

  // Import PDF books from phone.
  const addPdfBooks = async () => {
    try {
      setAdding(true);

      const result =
        await DocumentPicker.getDocumentAsync({
          type: 'application/pdf',
          multiple: true,
          copyToCacheDirectory: true,
        });

      if (
        result.canceled ||
        !result.assets?.length
      ) {
        return;
      }

      if (Platform.OS === 'web') {
        Alert.alert(
          'Android Recommended',
          'PDF importing and permanent storage are currently supported on Android. Please use your Android app.'
        );

        return;
      }

      prepareFolder();

      const updatedBooks = [...books];

      let addedCount = 0;

      for (const asset of result.assets) {
        const originalName =
          asset.name || 'PDF Book.pdf';

        const safeName = originalName.replace(
          /[^a-zA-Z0-9._-]/g,
          '_'
        );

        const uniqueName =
          `${Date.now()}_${addedCount}_${safeName}`;

        const sourceFile = new File(asset.uri);

        const destinationFile = new File(
          pdfFolder,
          uniqueName
        );

        await sourceFile.copy(destinationFile);

        updatedBooks.push({
          id: uniqueName,
          name: originalName,
          uri: destinationFile.uri,
          size: asset.size || 0,
        });

        addedCount++;
      }

      await saveLibrary(updatedBooks);

      Alert.alert(
        'Books Added',
        `${addedCount} PDF book(s) added successfully.`
      );
    } catch (error) {
      console.error(
        'PDF import error:',
        error
      );

      Alert.alert(
        'Import Failed',
        'Could not add the selected PDF files. Please try again.'
      );
    } finally {
      setAdding(false);
    }
  };

  // OPEN SELECTED PDF BOOK.
  const openBook = (book: PdfBook) => {
    router.push({
      pathname: '/pdf-store/reader',
      params: {
        uri: book.uri,
        title: book.name,
      },
    });
  };

  // Delete PDF book.
  const deleteBook = (book: PdfBook) => {
    Alert.alert(
      'Remove Book',
      `Do you want to remove "${book.name}"?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            try {
              if (Platform.OS !== 'web') {
                const file = new File(book.uri);

                if (file.exists) {
                  file.delete();
                }
              }

              const updatedBooks = books.filter(
                (item) => item.id !== book.id
              );

              await saveLibrary(updatedBooks);
            } catch (error) {
              console.error(
                'Could not remove PDF:',
                error
              );

              Alert.alert(
                'Error',
                'Could not remove this book.'
              );
            }
          },
        },
      ]
    );
  };

  // Search books.
  const filteredBooks = useMemo(() => {
    return books.filter((book) =>
      book.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [books, search]);

  // Format file size.
  const formatSize = (bytes: number) => {
    if (!bytes) return 'PDF document';

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(0)} KB`;
    }

    return `${(
      bytes /
      (1024 * 1024)
    ).toFixed(1)} MB`;
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AppHeader
        title="PDF Book Store"
       
        onBack={() => safeGoBack()}
      />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Introduction */}
        <View style={styles.intro}>
          <View style={styles.introIcon}>
            <BookOpen
              size={30}
              color="#D9433D"
            />
          </View>

          <View style={styles.introText}>
            <Text style={styles.heading}>
              My PDF Library
            </Text>

            <Text style={styles.subtitle}>
              Add your books and keep them in one place.
            </Text>
          </View>
        </View>

        {/* Add PDF button */}
        <Pressable
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.pressed,
            adding && styles.disabledButton,
          ]}
          onPress={addPdfBooks}
          disabled={adding}
        >
          {adding ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <FilePlus2
              size={22}
              color="#FFFFFF"
            />
          )}

          <Text style={styles.addButtonText}>
            {adding
              ? 'Adding PDF Books...'
              : 'Add PDF Books'}
          </Text>
        </Pressable>

        <Text style={styles.instruction}>
          Choose PDF books from your phone's Files or Downloads folder.
        </Text>

        {/* Book count */}
        <View style={styles.statsCard}>
          <View style={styles.statsIcon}>
            <FileText
              size={23}
              color="#D9433D"
            />
          </View>

          <View style={styles.statsText}>
            <Text style={styles.statsNumber}>
              {books.length}
            </Text>

            <Text style={styles.statsLabel}>
              Books in your library
            </Text>
          </View>
        </View>

        {/* Library heading */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            My Books
          </Text>

          <Text style={styles.bookCount}>
            {books.length} books
          </Text>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Search
            size={19}
            color="#858B99"
          />

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search your PDF books..."
            placeholderTextColor="#9CA3AF"
            style={styles.searchInput}
          />
        </View>

        {/* Loading */}
        {loading ? (
          <View style={styles.loading}>
            <ActivityIndicator
              size="large"
              color="#D9433D"
            />

            <Text style={styles.emptyText}>
              Loading your library...
            </Text>
          </View>
        ) : filteredBooks.length === 0 ? (
          /* Empty library */
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <BookOpen
                size={35}
                color="#D9433D"
              />
            </View>

            <Text style={styles.emptyTitle}>
              {search
                ? 'No books found'
                : 'Your library is empty'}
            </Text>

            <Text style={styles.emptyText}>
              {search
                ? 'Try another book name.'
                : 'Tap Add PDF Books to choose books from your phone.'}
            </Text>
          </View>
        ) : (
          /* PDF book list */
          filteredBooks.map((book) => (
            <Pressable
              key={book.id}
              style={({ pressed }) => [
                styles.bookCard,
                pressed && styles.pressed,
              ]}
              onPress={() => openBook(book)}
              accessibilityRole="button"
              accessibilityLabel={`Read ${book.name}`}
            >
              {/* PDF icon */}
              <View style={styles.pdfIcon}>
                <FileText
                  size={27}
                  color="#D9433D"
                />

                <Text style={styles.pdfLabel}>
                  PDF
                </Text>
              </View>

              {/* Book information */}
              <View style={styles.bookInfo}>
                <Text
                  style={styles.bookName}
                  numberOfLines={2}
                >
                  {book.name}
                </Text>

                <Text style={styles.bookSize}>
                  {formatSize(book.size)}
                </Text>

                <Text style={styles.savedLabel}>
                  Tap to read this book
                </Text>
              </View>

              {/* Read arrow */}
              <ChevronRight
                size={21}
                color="#858B99"
              />

              {/* Delete button */}
              <Pressable
                onPress={(event) => {
                  event.stopPropagation();
                  deleteBook(book);
                }}
                style={styles.deleteButton}
                accessibilityRole="button"
                accessibilityLabel={`Remove ${book.name}`}
              >
                <Trash2
                  size={19}
                  color="#D9433D"
                />
              </Pressable>
            </Pressable>
          ))
        )}

        {/* Reading tip */}
        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>
            Reading tip
          </Text>

          <Text style={styles.tipText}>
            Tap any PDF book to open it in the reader.
            Your imported books are saved in the app's
            private storage on Android.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Screen styles.
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  container: {
    padding: 18,
    paddingBottom: 35,
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },

  intro: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 13,
  },

  introIcon: {
    width: 58,
    height: 58,
    borderRadius: 17,
    backgroundColor: '#FCE9E7',
    justifyContent: 'center',
    alignItems: 'center',
  },

  introText: {
    flex: 1,
  },

  heading: {
    color: '#252B3A',
    fontSize: 22,
    fontWeight: '900',
  },

  subtitle: {
    color: '#7D8493',
    fontSize: 13,
    marginTop: 5,
  },

  addButton: {
    minHeight: 58,
    borderRadius: 15,
    backgroundColor: 'rgb(14, 47, 163)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 11,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  pressed: {
    opacity: 0.8,
  },

  disabledButton: {
    opacity: 0.7,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },

  instruction: {
    color: '#858B99',
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 20,
  },

  statsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#ECEEF3',
  },

  statsIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: '#FCE9E7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  statsText: {
    gap: 3,
  },

  statsNumber: {
    color: '#252B3A',
    fontSize: 21,
    fontWeight: '900',
  },

  statsLabel: {
    color: '#858B99',
    fontSize: 12,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },

  sectionTitle: {
    color: '#252B3A',
    fontSize: 18,
    fontWeight: '900',
  },

  bookCount: {
    color: '#858B99',
    fontSize: 12,
    fontWeight: '600',
  },

  searchBox: {
    height: 51,
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8EAF0',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 10,
    marginBottom: 15,
  },

  searchInput: {
    flex: 1,
    color: '#252B3A',
    fontSize: 14,
  },

  loading: {
    alignItems: 'center',
    padding: 35,
    gap: 12,
  },

  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ECEEF3',
  },

  emptyIcon: {
    width: 70,
    height: 70,
    borderRadius: 22,
    backgroundColor: '#FCE9E7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },

  emptyTitle: {
    color: '#252B3A',
    fontSize: 17,
    fontWeight: '900',
  },

  emptyText: {
    color: '#858B99',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 7,
  },

  bookCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 11,
    borderWidth: 1,
    borderColor: '#ECEEF3',
  },

  pdfIcon: {
    width: 53,
    height: 61,
    borderRadius: 11,
    backgroundColor: '#FCE9E7',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },

  pdfLabel: {
    color: '#D9433D',
    fontSize: 9,
    fontWeight: '900',
  },

  bookInfo: {
    flex: 1,
  },

  bookName: {
    color: '#252B3A',
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 20,
  },

  bookSize: {
    color: '#858B99',
    fontSize: 11,
    marginTop: 5,
  },

  savedLabel: {
    color: '#29966B',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 4,
  },

  deleteButton: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: '#FFF0EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  tipCard: {
    backgroundColor: '#FFF7E9',
    borderRadius: 14,
    padding: 15,
    marginTop: 18,
  },

  tipTitle: {
    color: '#94651E',
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 5,
  },

  tipText: {
    color: '#806C4A',
    fontSize: 12,
    lineHeight: 19,
  },
});
