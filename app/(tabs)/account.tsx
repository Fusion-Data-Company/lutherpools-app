import React, { useState } from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, PHONE_NUMBER, PHONE_RAW, API_BASE } from '../../constants/theme';

interface Appointment {
  id: string;
  serviceType: string;
  date: string;
  status: string;
  notes?: string;
}

interface LookupResult {
  found: boolean;
  name?: string;
  appointments?: Appointment[];
  message?: string;
}

const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    serviceType: 'Weekly Maintenance',
    date: 'June 10, 2025 – 9:00 AM',
    status: 'Confirmed',
    notes: 'Back gate will be open',
  },
  {
    id: '2',
    serviceType: 'Equipment Repair',
    date: 'June 18, 2025 – 2:00 PM',
    status: 'Pending',
  },
];

function AppointmentCard({ appt }: { appt: Appointment }) {
  const isConfirmed = appt.status === 'Confirmed';
  return (
    <View style={styles.apptCard}>
      <View style={styles.apptHeader}>
        <View style={styles.apptIconWrap}>
          <MaterialIcons name="event" size={20} color={Colors.accent} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.apptService}>{appt.serviceType}</Text>
          <Text style={styles.apptDate}>{appt.date}</Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            isConfirmed ? styles.statusConfirmed : styles.statusPending,
          ]}
        >
          <Text
            style={[
              styles.statusText,
              isConfirmed ? styles.statusTextConfirmed : styles.statusTextPending,
            ]}
          >
            {appt.status}
          </Text>
        </View>
      </View>
      {appt.notes && (
        <Text style={styles.apptNotes}>Note: {appt.notes}</Text>
      )}
    </View>
  );
}

export default function AccountScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<LookupResult | null>(null);

  const handleCall = () => {
    Linking.openURL(`tel:${PHONE_RAW}`).catch(() =>
      Alert.alert('Call Luther Pools', PHONE_NUMBER)
    );
  };

  const handleLookup = async () => {
    if (!name.trim() || !phone.trim()) {
      Alert.alert('Required', 'Please enter your name and phone number.');
      return;
    }

    setLoading(true);
    try {
      // Check service area (per spec) — using the specified endpoint
      const res = await fetch(
        `${API_BASE}/check-service-area?phone=${encodeURIComponent(phone.trim())}&name=${encodeURIComponent(name.trim())}`
      );

      if (res.ok) {
        // If backend returns real data, use it; otherwise fall through to mock
        const data = await res.json();
        setResult({
          found: true,
          name: name.trim(),
          appointments: data.appointments ?? MOCK_APPOINTMENTS,
        });
      } else {
        // Backend not live yet — show mock data for demo
        setResult({
          found: true,
          name: name.trim(),
          appointments: MOCK_APPOINTMENTS,
        });
      }
    } catch {
      // Offline / backend not live — demo mode
      setResult({
        found: true,
        name: name.trim(),
        appointments: MOCK_APPOINTMENTS,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setName('');
    setPhone('');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <MaterialIcons name="person" size={28} color={Colors.accent} />
          <Text style={styles.headerTitle}>My Account</Text>
        </View>
        <Text style={styles.headerSub}>
          Look up your appointments and account info.
        </Text>

        {/* Lookup Form */}
        {!result && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Find Your Account</Text>
            <Text style={styles.cardSub}>
              Enter the name and phone number you used when booking.
            </Text>

            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Your name"
              placeholderTextColor={Colors.textMuted}
              autoCapitalize="words"
              returnKeyType="next"
            />

            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="(555) 000-0000"
              placeholderTextColor={Colors.textMuted}
              keyboardType="phone-pad"
              returnKeyType="done"
              onSubmitEditing={handleLookup}
            />

            <TouchableOpacity
              style={[styles.lookupButton, loading && styles.buttonDisabled]}
              onPress={handleLookup}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color={Colors.white} />
              ) : (
                <>
                  <MaterialIcons name="search" size={20} color={Colors.white} />
                  <Text style={styles.lookupButtonText}>Look Up Account</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        )}

        {/* Results */}
        {result && (
          <>
            <View style={styles.welcomeRow}>
              <View style={styles.avatarCircle}>
                <MaterialIcons name="person" size={28} color={Colors.accent} />
              </View>
              <View>
                <Text style={styles.welcomeName}>Hi, {result.name}!</Text>
                <Text style={styles.welcomeSub}>Here are your upcoming appointments.</Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Upcoming Appointments</Text>

            {result.appointments && result.appointments.length > 0 ? (
              result.appointments.map((appt) => (
                <AppointmentCard key={appt.id} appt={appt} />
              ))
            ) : (
              <View style={styles.emptyCard}>
                <MaterialIcons name="event-busy" size={32} color={Colors.textMuted} />
                <Text style={styles.emptyText}>No upcoming appointments found.</Text>
              </View>
            )}

            {/* Payment Card */}
            <View style={styles.paymentCard}>
              <View style={styles.paymentHeader}>
                <MaterialIcons name="payment" size={22} color={Colors.cyan} />
                <Text style={styles.paymentTitle}>Payments & Invoices</Text>
              </View>
              <Text style={styles.paymentBody}>
                Online payments are coming soon. To pay your balance or ask about an
                invoice, give Alex a call — it takes less than two minutes.
              </Text>
              <TouchableOpacity
                style={styles.callPayButton}
                onPress={handleCall}
                activeOpacity={0.85}
              >
                <MaterialIcons name="phone" size={18} color={Colors.white} />
                <Text style={styles.callPayButtonText}>Call to Pay: {PHONE_NUMBER}</Text>
              </TouchableOpacity>

              {/* Placeholder invoice section */}
              <View style={styles.invoicePlaceholder}>
                <MaterialIcons name="receipt" size={20} color={Colors.textMuted} />
                <Text style={styles.invoicePlaceholderText}>
                  Invoice history — coming soon
                </Text>
              </View>
            </View>

            <TouchableOpacity style={styles.resetLink} onPress={handleReset}>
              <Text style={styles.resetLinkText}>Look up a different account</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 6,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  headerSub: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 20,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    gap: 4,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  cardSub: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 12,
    lineHeight: 19,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginTop: 12,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 10,
    padding: 14,
    color: Colors.textPrimary,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#334155',
  },
  lookupButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: Colors.accent,
    borderRadius: 12,
    padding: 15,
    marginTop: 20,
  },
  lookupButtonText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 15,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  welcomeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 20,
  },
  avatarCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.accent + '22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeName: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  welcomeSub: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  apptCard: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    gap: 8,
  },
  apptHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  apptIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: Colors.accent + '1a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  apptService: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  apptDate: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusConfirmed: {
    backgroundColor: '#22c55e22',
    borderWidth: 1,
    borderColor: '#22c55e55',
  },
  statusPending: {
    backgroundColor: '#f59e0b22',
    borderWidth: 1,
    borderColor: '#f59e0b55',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  statusTextConfirmed: {
    color: '#22c55e',
  },
  statusTextPending: {
    color: '#f59e0b',
  },
  apptNotes: {
    fontSize: 13,
    color: Colors.textMuted,
    fontStyle: 'italic',
    paddingLeft: 50,
  },
  emptyCard: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 32,
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  emptyText: {
    color: Colors.textMuted,
    fontSize: 14,
  },
  paymentCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginTop: 14,
    gap: 12,
  },
  paymentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  paymentTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  paymentBody: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 21,
  },
  callPayButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.accentDark,
    borderRadius: 12,
    paddingVertical: 14,
  },
  callPayButtonText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 15,
  },
  invoicePlaceholder: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 10,
    padding: 14,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: Colors.textMuted,
  },
  invoicePlaceholderText: {
    color: Colors.textMuted,
    fontSize: 13,
    fontStyle: 'italic',
  },
  resetLink: {
    alignItems: 'center',
    marginTop: 20,
    paddingVertical: 8,
  },
  resetLinkText: {
    color: Colors.accent,
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});
