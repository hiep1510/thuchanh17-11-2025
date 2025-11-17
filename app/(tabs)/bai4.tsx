import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  Text,
  FlatList,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

interface Todo {
  id: string;
  text: string;
  createdAt: number;
}

export default function Bai4Screen() {
  const [input, setInput] = useState('');
  const [todos, setTodos] = useState<Todo[]>([]);
  const [error, setError] = useState('');

  const addTodo = () => {
    if (input.trim() === '') {
      setError('Vui lòng nhập công việc');
      return;
    }

    const newTodo: Todo = {
      id: Date.now().toString(),
      text: input.trim(),
      createdAt: Date.now(),
    };

    setTodos([newTodo, ...todos]);
    setInput('');
    setError('');
  };

  const deleteTodo = (id: string) => {
    Alert.alert('Xóa công việc', 'Bạn có chắc muốn xóa công việc này?', [
      {
        text: 'Hủy',
        onPress: () => {},
        style: 'cancel',
      },
      {
        text: 'Xóa',
        onPress: () => {
          setTodos(todos.filter((todo) => todo.id !== id));
        },
        style: 'destructive',
      },
    ]);
  };

  const clearAll = () => {
    if (todos.length === 0) return;

    Alert.alert('Xóa tất cả', 'Bạn có chắc muốn xóa tất cả công việc?', [
      {
        text: 'Hủy',
        onPress: () => {},
        style: 'cancel',
      },
      {
        text: 'Xóa tất cả',
        onPress: () => {
          setTodos([]);
          setError('');
        },
        style: 'destructive',
      },
    ]);
  };

  const renderTodoItem = ({ item, index }: { item: Todo; index: number }) => (
    <TouchableOpacity
      style={styles.todoItem}
      onPress={() => deleteTodo(item.id)}
      activeOpacity={0.7}
    >
      <View style={styles.todoContent}>
        <Text style={styles.todoIndex}>{index + 1}.</Text>
        <Text style={styles.todoText} numberOfLines={2}>
          {item.text}
        </Text>
      </View>
      <Text style={styles.deleteHint}>❌</Text>
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Danh Sách Công Việc</Text>

        {/* Input Section */}
        <View style={styles.inputSection}>
          <TextInput
            style={[styles.input, error && styles.inputError]}
            placeholder="Nhập công việc mới..."
            placeholderTextColor="#999"
            value={input}
            onChangeText={(text) => {
              setInput(text);
              setError('');
            }}
            onSubmitEditing={addTodo}
          />
          <TouchableOpacity
            style={styles.addButton}
            onPress={addTodo}
            activeOpacity={0.8}
          >
            <Text style={styles.addButtonText}>Thêm</Text>
          </TouchableOpacity>
        </View>

        {/* Error Message */}
        {error && <Text style={styles.errorText}>{error}</Text>}

        {/* Stats */}
        <View style={styles.statsContainer}>
          <Text style={styles.statsText}>📋 Tổng công việc: {todos.length}</Text>
          {todos.length > 0 && (
            <TouchableOpacity onPress={clearAll}>
              <Text style={styles.clearAllText}>Xóa tất cả</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Todo List */}
        {todos.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📝</Text>
            <Text style={styles.emptyText}>Chưa có công việc nào</Text>
            <Text style={styles.emptySubText}>Thêm một công việc để bắt đầu</Text>
          </View>
        ) : (
          <FlatList
            data={todos}
            renderItem={renderTodoItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.listContent}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        )}

        {/* Info */}
        {todos.length > 0 && (
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>💡 Nhấn vào công việc để xóa</Text>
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
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
    marginBottom: 16,
  },
  inputSection: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#f9f9f9',
  },
  inputError: {
    borderColor: '#f44336',
    backgroundColor: '#ffebee',
  },
  addButton: {
    backgroundColor: '#4caf50',
    borderRadius: 8,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  errorText: {
    color: '#f44336',
    fontSize: 12,
    marginBottom: 12,
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    marginBottom: 12,
  },
  statsText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  clearAllText: {
    color: '#f44336',
    fontSize: 12,
    fontWeight: '600',
  },
  listContent: {
    paddingVertical: 8,
  },
  todoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 8,
  },
  todoContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  todoIndex: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2196F3',
    minWidth: 24,
  },
  todoText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  deleteHint: {
    fontSize: 14,
    marginLeft: 8,
  },
  separator: {
    height: 0,
  },
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#999',
    marginBottom: 4,
  },
  emptySubText: {
    fontSize: 12,
    color: '#ccc',
  },
  infoBox: {
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#e8f5e9',
    borderLeftWidth: 3,
    borderLeftColor: '#4caf50',
    borderRadius: 4,
  },
  infoText: {
    fontSize: 12,
    color: '#2e7d32',
    fontWeight: '500',
  },
});
