import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Animated,
} from 'react-native';

export default function Bai2Screen() {
  const [count, setCount] = useState(0);
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    setCount(count + 1);

    // Animation hiệu ứng khi nhấn
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.2,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Đếm Số Lần Nhấn Nút</Text>

        {/* Display Count */}
        <View style={styles.countContainer}>
          <Text style={styles.countLabel}>Bạn đã nhấn:</Text>
          <Animated.Text
            style={[
              styles.countNumber,
              {
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            {count}
          </Animated.Text>
          <Text style={styles.countUnit}>lần</Text>
        </View>

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={handlePress}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Nhấn tôi</Text>
        </TouchableOpacity>

        {/* Reset Button */}
        {count > 0 && (
          <TouchableOpacity
            style={styles.resetButton}
            onPress={handleReset}
            activeOpacity={0.7}
          >
            <Text style={styles.resetButtonText}>Reset</Text>
          </TouchableOpacity>
        )}

        {/* Fun Messages */}
        {count > 0 && (
          <View style={styles.messageContainer}>
            {count < 5 && (
              <Text style={styles.message}>🎯 Bạn vừa mới bắt đầu!</Text>
            )}
            {count >= 5 && count < 10 && (
              <Text style={styles.message}>⚡ Bạn đang trở nên mạnh mẽ!</Text>
            )}
            {count >= 10 && count < 20 && (
              <Text style={styles.message}>💪 Tuyệt vời! Tiếp tục nào!</Text>
            )}
            {count >= 20 && (
              <Text style={styles.message}>🔥 Bạn là siêu nhân!</Text>
            )}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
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
    marginBottom: 30,
  },
  countContainer: {
    alignItems: 'center',
    marginBottom: 30,
    backgroundColor: '#f0f7ff',
    borderRadius: 12,
    paddingVertical: 20,
  },
  countLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  countNumber: {
    fontSize: 60,
    fontWeight: '800',
    color: '#2196F3',
  },
  countUnit: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#2196F3',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginBottom: 12,
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  resetButton: {
    backgroundColor: '#ff9800',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  messageContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  message: {
    fontSize: 16,
    color: '#2196F3',
    fontWeight: '600',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
