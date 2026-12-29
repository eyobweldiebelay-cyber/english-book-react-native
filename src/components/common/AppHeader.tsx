
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { ArrowLeft } from 'lucide-react-native';
import { safeGoBack } from '../../utils/navigation';

type AppHeaderProps = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  right?: React.ReactNode;
};

function getHeaderColor(title: string) {
  const name = title.toLowerCase();

  if (name.includes('grammar')) return '#2455A4';
  if (name.includes('vocabulary') || name.includes('speaking')) return '#087F70';
  if (name.includes('reading') || name.includes('writing')) return '#7541A5';
  if (name.includes('smart') || name.includes('tool')) return '#5941A5';
  if (name.includes('pdf') || name.includes('book')) return '#B34D36';
  if (name.includes('learn')) return '#176B9B';
  if (name.includes('quiz') || name.includes('test')) return '#A66A13';

  return '#263B5C';
}

export default function AppHeader({
  title,
  subtitle,
  onBack,
  right,
}: AppHeaderProps) {
  const backgroundColor = getHeaderColor(title);

  return (
    <View style={[styles.header, { backgroundColor }]}>
      <Pressable
        onPress={onBack || (() => safeGoBack())}
        hitSlop={10}
        style={styles.backButton}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <ArrowLeft size={23} color="#FFFFFF" />
      </Pressable>

      <View style={styles.titleArea}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>

        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      <View style={styles.rightArea}>
        {right}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  backButton: {
  
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  titleArea: {
    flex: 1,
    marginLeft: 14,
    marginRight: 8,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
  },

  subtitle: {
    color: '#E5EAF4',
    fontSize: 12,
    marginTop: 4,
  },

  rightArea: {
    minWidth: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
