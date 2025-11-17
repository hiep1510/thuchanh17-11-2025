import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  Text,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function Bai1Screen() {
  const [text, setText] = useState('');

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.label}>Nhập nội dung:</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập nội dung…"
          placeholderTextColor="#999"
          value={text}
          onChangeText={setText}
          multiline
          numberOfLines={4}
        />

        <View style={styles.divider} />

        <Text style={styles.label}>Nội dung hiển thị:</Text>
        <View style={styles.displayBox}>
          <Text style={styles.displayText}>
            {text.trim() === '' ? 'Chưa có nội dung' : text}
          </Text>
        </View>

        {text.trim() !== '' && (
          <View style={styles.statsContainer}>
            <Text style={styles.statText}>Số ký tự: {text.length}</Text>
            <Text style={styles.statText}>Số từ: {text.trim().split(/\s+/).length}</Text>
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#f9f9f9',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 20,
  },
  displayBox: {
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
    minHeight: 80,
    justifyContent: 'center',
  },
  displayText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  statsContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
});
