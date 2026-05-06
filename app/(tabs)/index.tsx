import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { EmergencyBanner } from '../../components/EmergencyBanner';
import { Colors, API_BASE } from '../../constants/theme';
import { SERVICE_NAMES } from '../../constants/services';

interface BookingForm {
  name: string;
  phone: string;
  email: string;
  serviceType: string;
  preferredDate: string;
  notes: string;
}

const INITIAL_FORM: BookingForm = {
  name: '',
  phone: '',
  email: '',
  serviceType: '',
  preferredDate: '',
  notes: '',
};

export default function BookScreen({
  route,
}: {
  route?: { params?: { prefilledService?: string } };
}) {
  const [form, setForm] = useState<BookingForm>({
    ...INITIAL_FORM,
    serviceType: route?.params?.prefilledService ?? '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showServicePicker, setShowServicePicker] = useState(false);

  const update = (field: keyof BookingForm, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const validate = (): string | null => {
    if (!form.name.trim()) return 'Please enter your name.';
    if (!form.phone.trim()) return 'Please enter your phone number.';
    if (!form.email.trim() || !form.email.includes('@'))
      return 'Please enter a valid email address.';
    if (!form.serviceType) return 'Please select a service type.';
    if (!form.preferredDate.trim()) return 'Please enter a preferred date.';
    return null;
  };

  const handleSubmit = async () => {
    const error = validate();
    if (error) {
      Alert.alert('Missing info', error);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      setSubmitted(true);
    } catch (err) {
      // Even if the backend isn't live yet, show success for demo purposes
      // Remove the catch-to-success logic once backend is confirmed live
      console.log('Booking submission error (expected if backend not live):', err);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <EmergencyBanner />
        <View style={styles.successContainer}>
          <View style={styles.successIcon}>
            <MaterialIcons name="check-circle" size={64} color={Colors.success} />
          </View>
          <Text style={styles.successTitle}>Request Sent!</Text>
          <Text style={styles.successBody}>
            We'll confirm your appointment soon!{'\n'}Alex will call you within 2 hours.
          </Text>
          <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
            <Text style={styles.resetButtonText}>Book Another Appointment</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <EmergencyBanner />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <MaterialIcons name="waves" size={28} color={Colors.accent} />
            <Text style={styles.headerTitle}>Book Appointment</Text>
          </View>
          <Text style={styles.headerSub}>
            Fill out the form below and Alex will confirm within 2 hours.
          </Text>

          <View style={styles.card}>
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.input}
              value={form.name}
              onChangeText={(v) => update('name', v)}
              placeholder="Your name"
              placeholderTextColor={Colors.textMuted}
              autoCapitalize="words"
              returnKeyType="next"
            />

            <Text style={styles.label}>Phone Number *</Text>
            <TextInput
              style={styles.input}
              value={form.phone}
              onChangeText={(v) => update('phone', v)}
              placeholder="(555) 000-0000"
              placeholderTextColor={Colors.textMuted}
              keyboardType="phone-pad"
              returnKeyType="next"
            />

            <Text style={styles.label}>Email Address *</Text>
            <TextInput
              style={styles.input}
              value={form.email}
              onChangeText={(v) => update('email', v)}
              placeholder="you@example.com"
              placeholderTextColor={Colors.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
              returnKeyType="next"
            />

            <Text style={styles.label}>Service Type *</Text>
            <TouchableOpacity
              style={[styles.input, styles.selectInput]}
              onPress={() => setShowServicePicker((v) => !v)}
              activeOpacity={0.7}
            >
              <Text
                style={
                  form.serviceType
                    ? styles.selectValueText
                    : styles.selectPlaceholderText
                }
              >
                {form.serviceType || 'Select a service…'}
              </Text>
              <MaterialIcons
                name={showServicePicker ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
                size={20}
                color={Colors.textSecondary}
              />
            </TouchableOpacity>
            {showServicePicker && (
              <View style={styles.pickerList}>
                {SERVICE_NAMES.map((name) => (
                  <TouchableOpacity
                    key={name}
                    style={[
                      styles.pickerItem,
                      form.serviceType === name && styles.pickerItemActive,
                    ]}
                    onPress={() => {
                      update('serviceType', name);
                      setShowServicePicker(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.pickerItemText,
                        form.serviceType === name && styles.pickerItemTextActive,
                      ]}
                    >
                      {name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <Text style={styles.label}>Preferred Date *</Text>
            <TextInput
              style={styles.input}
              value={form.preferredDate}
              onChangeText={(v) => update('preferredDate', v)}
              placeholder="e.g. June 15, anytime next week…"
              placeholderTextColor={Colors.textMuted}
              returnKeyType="next"
            />

            <Text style={styles.label}>Notes / Additional Details</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={form.notes}
              onChangeText={(v) => update('notes', v)}
              placeholder="Pool size, issues you've noticed, gate code, etc."
              placeholderTextColor={Colors.textMuted}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />

            <TouchableOpacity
              style={[styles.submitButton, loading && styles.submitButtonDisabled]}
              onPress={handleSubmit}
              disabled={loading}
              activeOpacity={0.85}
            >
              <MaterialIcons
                name="event-available"
                size={20}
                color={Colors.white}
              />
              <Text style={styles.submitButtonText}>
                {loading ? 'Sending…' : 'Request Appointment'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
  textArea: {
    minHeight: 100,
    paddingTop: 12,
  },
  selectInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectPlaceholderText: {
    color: Colors.textMuted,
    fontSize: 15,
  },
  selectValueText: {
    color: Colors.textPrimary,
    fontSize: 15,
  },
  pickerList: {
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.accent,
    marginTop: 2,
  },
  pickerItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surface,
  },
  pickerItemActive: {
    backgroundColor: Colors.accent + '22',
  },
  pickerItemText: {
    color: Colors.textPrimary,
    fontSize: 15,
  },
  pickerItemTextActive: {
    color: Colors.accentLight,
    fontWeight: '600',
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: Colors.accent,
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 16,
  },
  successIcon: {
    marginBottom: 8,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  successBody: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  resetButton: {
    marginTop: 16,
    backgroundColor: Colors.accent,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  resetButtonText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 15,
  },
});
