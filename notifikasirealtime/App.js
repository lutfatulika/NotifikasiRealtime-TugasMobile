import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

export default function App() {
  const [notifications, setNotifications] = useState([]);
  const [status] = useState('Online');

  useEffect(() => {
    let count = 1;

    const interval = setInterval(() => {
      const waktu = new Date().toLocaleTimeString();

      const newNotification = {
        id: count,
        pesan: `Pesan Real-Time ke-${count}`,
        waktu: waktu,
      };

      setNotifications((prev) => [
        newNotification,
        ...prev,
      ]);

      count++;
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const hapusSemua = () => {
    setNotifications([]);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}>
        Notifikasi Real-Time
      </Text>

      {/* Status */}
      <View style={styles.statusBox}>
        <Text style={styles.status}>
          Status Server : {status}
        </Text>
      </View>

      {/* Counter */}
      <View style={styles.counterBox}>
        <Text style={styles.counter}>
          Total Notifikasi : {notifications.length}
        </Text>
      </View>

      {/* Tombol */}
      <TouchableOpacity
        style={styles.button}
        onPress={hapusSemua}
      >
        <Text style={styles.buttonText}>
          Hapus Semua
        </Text>
      </TouchableOpacity>

      {/* Daftar Notifikasi */}
      <ScrollView style={styles.list}>
        {notifications.map((item) => (
          <View
            key={item.id}
            style={styles.notificationCard}
          >
            <Text style={styles.notificationTitle}>
              🔔 Notifikasi Baru
            </Text>

            <Text style={styles.notificationText}>
              {item.pesan}
            </Text>

            <Text style={styles.time}>
              {item.waktu}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: '#F5F5F5',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },

  statusBox: {
    backgroundColor: '#DFF6DD',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },

  status: {
    textAlign: 'center',
    color: 'green',
    fontWeight: 'bold',
  },

  counterBox: {
    backgroundColor: '#E3F2FD',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },

  counter: {
    textAlign: 'center',
    fontWeight: 'bold',
  },

  button: {
    backgroundColor: '#F44336',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  list: {
    flex: 1,
  },

  notificationCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 3,
  },

  notificationTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5,
  },

  notificationText: {
    fontSize: 15,
  },

  time: {
    marginTop: 8,
    color: 'gray',
    fontSize: 12,
  },
});