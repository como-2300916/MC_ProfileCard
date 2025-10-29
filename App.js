import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      {/* Decorative top circle */}
      <View style={styles.topCircle} />

      <View style={styles.card}>
        {/* Profile Image */}
        <View style={styles.imageWrapper}>
          <Image
            source={require('./assets/BINIMIKA.png')}
            style={styles.profileImage}
          />
        </View>

        {/* Name and Description */}
        <Text style={styles.name}>Ysabell Como</Text>
        <Text style={styles.description}>Bachelor of Science in Information Technology</Text>

        {/* Short Bio / About Me */}
        <Text style={styles.about}>
          I am a passionate IT student who loves creating digital solutions and learning about design, coding, and emerging technologies.
        </Text>

        {/* Accent Line */}
        <View style={styles.accentLine} />

        {/* Contact Information */}
        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>📧 Email:</Text>
            <Text style={styles.infoText}>2300916@ub.edu.ph</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>📞 Phone:</Text>
            <Text style={styles.infoText}>+63 993 982 4015</Text>
          </View>
        </View>

        {/* Contact Button */}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Contact</Text>
        </TouchableOpacity>
      </View>

      {/* Decorative bottom circle */}
      <View style={styles.bottomCircle} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAD6C5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topCircle: {
    position: 'absolute',
    top: -100,
    right: -80,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#F4A896',
    opacity: 0.3,
  },
  bottomCircle: {
    position: 'absolute',
    bottom: -100,
    left: -80,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#F4A896',
    opacity: 0.3,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingVertical: 40,
    paddingHorizontal: 30,
    alignItems: 'center',
    width: '88%',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 8,
  },
  imageWrapper: {
    borderWidth: 4,
    borderColor: '#E96E5B',
    borderRadius: 80,
    padding: 5,
    marginBottom: 20,
    shadowColor: '#E96E5B',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },
  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
  },
  description: {
    fontSize: 15,
    color: '#777',
    textAlign: 'center',
    marginBottom: 8,
    paddingHorizontal: 15,
  },
  about: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  accentLine: {
    width: 60,
    height: 3,
    backgroundColor: '#E96E5B',
    borderRadius: 2,
    marginBottom: 20,
  },
  infoSection: {
    width: '100%',
    marginBottom: 30,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  infoLabel: {
    fontSize: 15,
    color: '#E96E5B',
    fontWeight: '600',
  },
  infoText: {
    fontSize: 15,
    color: '#333',
    textAlign: 'right',
  },
  button: {
    backgroundColor: '#E96E5B',
    paddingVertical: 14,
    paddingHorizontal: 70,
    borderRadius: 30,
    shadowColor: '#E96E5B',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 6,
    elevation: 6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});




