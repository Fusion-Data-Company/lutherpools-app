import React, { useState } from 'react';
import {
  Alert,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Colors, PHONE_NUMBER, PHONE_RAW } from '../constants/theme';

export function EmergencyBanner() {
  const [expanded, setExpanded] = useState(false);

  const handleCall = () => {
    Linking.openURL(`tel:${PHONE_RAW}`).catch(() =>
      Alert.alert('Call Luther Pools', PHONE_NUMBER)
    );
  };

  if (expanded) {
    return (
      <View style={styles.expandedBanner}>
        <Text style={styles.expandedTitle}>Pool Emergency?</Text>
        <Text style={styles.expandedSubtitle}>Alex picks up 7 days a week.</Text>
        <TouchableOpacity style={styles.callButton} onPress={handleCall}>
          <Text style={styles.callButtonText}>Call {PHONE_NUMBER}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setExpanded(false)}>
          <Text style={styles.dismissText}>Dismiss</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <TouchableOpacity
      style={styles.banner}
      onPress={() => setExpanded(true)}
      activeOpacity={0.85}
    >
      <Text style={styles.bannerText}>⚠ EMERGENCY?  Tap to call now</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: Colors.emergency,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  bannerText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 0.5,
  },
  expandedBanner: {
    backgroundColor: Colors.emergencyDark,
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    gap: 10,
  },
  expandedTitle: {
    color: Colors.white,
    fontWeight: '800',
    fontSize: 18,
  },
  expandedSubtitle: {
    color: '#fca5a5',
    fontSize: 14,
  },
  callButton: {
    backgroundColor: Colors.white,
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 8,
    marginTop: 4,
  },
  callButtonText: {
    color: Colors.emergencyDark,
    fontWeight: '700',
    fontSize: 16,
  },
  dismissText: {
    color: '#fca5a5',
    fontSize: 13,
    marginTop: 4,
  },
});
