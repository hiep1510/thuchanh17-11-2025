import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ScrollView,
} from 'react-native';

interface WeatherData {
  temperature: number;
  windSpeed: number;
  weatherCode: number;
  time: string;
}

export default function Bai3Screen() {
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [error, setError] = useState('');
  const [searchedCity, setSearchedCity] = useState('');

  const getWeatherDescription = (code: number): string => {
    const descriptions: { [key: number]: string } = {
      0: 'Trời quang mây',
      1: 'Chủ yếu quang mây',
      2: 'Có mây rải rác',
      3: 'Mây nhiều',
      45: 'Có sương mù',
      48: 'Sương mù đóng tuyết',
      51: 'Mưa nhẹ',
      53: 'Mưa vừa',
      55: 'Mưa nặng',
      61: 'Mưa nhẹ',
      63: 'Mưa vừa',
      65: 'Mưa rất to',
      71: 'Tuyết nhẹ',
      73: 'Tuyết vừa',
      75: 'Tuyết nặng',
      80: 'Mưa rào nhẹ',
      81: 'Mưa rào vừa',
      82: 'Mưa rào to',
      95: 'Bão có sét',
    };
    return descriptions[code] || 'Không xác định';
  };

  const fetchWeather = async () => {
    if (city.trim() === '') {
      setError('Vui lòng nhập tên thành phố');
      setWeatherData(null);
      return;
    }

    setLoading(true);
    setError('');
    setWeatherData(null);

    try {
      // Gọi Geocoding API để lấy tọa độ
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          city
        )}&count=1&language=vi&format=json`
      );
      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError('Không tìm thấy thành phố này');
        setLoading(false);
        return;
      }

      const { latitude, longitude, name, admin1, country } =
        geoData.results[0];

      // Gọi Weather API
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m&timezone=auto`
      );
      const weatherJsonData = await weatherResponse.json();

      if (weatherJsonData.current) {
        setWeatherData({
          temperature: weatherJsonData.current.temperature_2m,
          windSpeed: weatherJsonData.current.wind_speed_10m,
          weatherCode: weatherJsonData.current.weather_code,
          time: weatherJsonData.current.time,
        });
        setSearchedCity(`${name}, ${admin1 || ''} ${country}`.trim());
      }
    } catch (err) {
      setError('Lỗi kết nối. Vui lòng thử lại.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.card}>
        <Text style={styles.title}>Ứng Dụng Thời Tiết</Text>

        {/* Input */}
        <TextInput
          style={[styles.input, error && styles.inputError]}
          placeholder="Nhập tên thành phố (Hà Nội, TP.HCM, ...)"
          placeholderTextColor="#999"
          value={city}
          onChangeText={setCity}
        />

        {/* Error Message */}
        {error && <Text style={styles.errorText}>{error}</Text>}

        {/* Button */}
        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={fetchWeather}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={styles.buttonText}>Xem thời tiết</Text>
          )}
        </TouchableOpacity>

        {/* Loading State */}
        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#2196F3" />
            <Text style={styles.loadingText}>Đang tải…</Text>
          </View>
        )}

        {/* Weather Data Display */}
        {weatherData && !loading && (
          <View style={styles.weatherContainer}>
            <Text style={styles.cityName}>{searchedCity}</Text>

            <View style={styles.weatherCard}>
              <View style={styles.weatherItem}>
                <Text style={styles.weatherLabel}>🌡️ Nhiệt độ</Text>
                <Text style={styles.weatherValue}>{weatherData.temperature}°C</Text>
              </View>

              <View style={styles.weatherDivider} />

              <View style={styles.weatherItem}>
                <Text style={styles.weatherLabel}>💨 Tốc độ gió</Text>
                <Text style={styles.weatherValue}>{weatherData.windSpeed} km/h</Text>
              </View>

              <View style={styles.weatherDivider} />

              <View style={styles.weatherItem}>
                <Text style={styles.weatherLabel}>☁️ Tình trạng</Text>
                <Text style={styles.weatherValue}>
                  {getWeatherDescription(weatherData.weatherCode)}
                </Text>
              </View>
            </View>

            <Text style={styles.updateTime}>
              Cập nhật lúc: {new Date(weatherData.time).toLocaleTimeString('vi-VN')}
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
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
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#f9f9f9',
    marginBottom: 8,
  },
  inputError: {
    borderColor: '#f44336',
    backgroundColor: '#ffebee',
  },
  errorText: {
    color: '#f44336',
    fontSize: 12,
    marginBottom: 12,
    fontWeight: '500',
  },
  button: {
    backgroundColor: '#2196F3',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#2196F3',
    fontWeight: '600',
  },
  weatherContainer: {
    marginTop: 16,
  },
  cityName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
    textAlign: 'center',
  },
  weatherCard: {
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
  },
  weatherItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  weatherLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  weatherValue: {
    fontSize: 16,
    color: '#2196F3',
    fontWeight: '700',
  },
  weatherDivider: {
    height: 1,
    backgroundColor: '#bbdefb',
    marginVertical: 8,
  },
  updateTime: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
