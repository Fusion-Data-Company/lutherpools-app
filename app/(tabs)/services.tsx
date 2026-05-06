import React from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, PHONE_NUMBER, PHONE_RAW, EMAIL } from '../../constants/theme';
import { SERVICES, Service } from '../../constants/services';

function ServiceCard({
  service,
  onBook,
}: {
  service: Service;
  onBook: (name: string) => void;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.iconWrap}>
          <MaterialIcons
            name={service.icon as any}
            size={24}
            color={Colors.accent}
          />
        </View>
        <View style={styles.cardTitles}>
          <Text style={styles.cardName}>{service.name}</Text>
          <Text style={styles.cardDuration}>{service.duration}</Text>
        </View>
        <View style={styles.priceTag}>
          <Text style={styles.priceText}>{service.startingPrice}</Text>
        </View>
      </View>
      <Text style={styles.cardDescription}>{service.description}</Text>
      <TouchableOpacity
        style={styles.bookButton}
        onPress={() => onBook(service.name)}
        activeOpacity={0.85}
      >
        <MaterialIcons name="event" size={16} color={Colors.white} />
        <Text style={styles.bookButtonText}>Book This Service</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function ServicesScreen() {
  const router = useRouter();

  const handleBook = (serviceName: string) => {
    // Navigate to book tab with pre-filled service
    router.push({
      pathname: '/(tabs)/',
      params: { prefilledService: serviceName },
    } as any);
  };

  const handleCall = () => {
    Linking.openURL(`tel:${PHONE_RAW}`).catch(() =>
      Alert.alert('Call Luther Pools', PHONE_NUMBER)
    );
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${EMAIL}`).catch(() =>
      Alert.alert('Email Luther Pools', EMAIL)
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <MaterialIcons name="pool" size={28} color={Colors.accent} />
          <Text style={styles.headerTitle}>Services & Pricing</Text>
        </View>
        <Text style={styles.headerSub}>
          Professional pool care for the Sacramento Valley. All prices are starting
          rates — contact us for a custom quote.
        </Text>

        {SERVICES.map((service) => (
          <ServiceCard key={service.id} service={service} onBook={handleBook} />
        ))}

        {/* Contact Card */}
        <View style={styles.contactCard}>
          <Text style={styles.contactTitle}>Questions? We're here.</Text>
          <Text style={styles.contactSub}>
            Alex answers 7 days a week. No answering machines.
          </Text>

          <TouchableOpacity style={styles.contactRow} onPress={handleCall}>
            <View style={styles.contactIconWrap}>
              <MaterialIcons name="phone" size={20} color={Colors.accent} />
            </View>
            <View>
              <Text style={styles.contactLabel}>Call or Text</Text>
              <Text style={styles.contactValue}>{PHONE_NUMBER}</Text>
            </View>
            <MaterialIcons
              name="chevron-right"
              size={20}
              color={Colors.textMuted}
              style={{ marginLeft: 'auto' }}
            />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.contactRow} onPress={handleEmail}>
            <View style={styles.contactIconWrap}>
              <MaterialIcons name="email" size={20} color={Colors.accent} />
            </View>
            <View>
              <Text style={styles.contactLabel}>Email</Text>
              <Text style={styles.contactValue}>{EMAIL}</Text>
            </View>
            <MaterialIcons
              name="chevron-right"
              size={20}
              color={Colors.textMuted}
              style={{ marginLeft: 'auto' }}
            />
          </TouchableOpacity>
        </View>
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
    lineHeight: 20,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    gap: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.accent + '1a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitles: {
    flex: 1,
    gap: 2,
  },
  cardName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  cardDuration: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  priceTag: {
    backgroundColor: Colors.accentDark + '33',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.accent + '55',
  },
  priceText: {
    color: Colors.accentLight,
    fontSize: 13,
    fontWeight: '700',
  },
  cardDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 21,
  },
  bookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.accent,
    borderRadius: 10,
    paddingVertical: 12,
  },
  bookButtonText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 14,
  },
  contactCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginTop: 8,
    gap: 4,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  contactSub: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 14,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 10,
  },
  contactIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.accent + '1a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactLabel: {
    fontSize: 12,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  contactValue: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.surfaceAlt,
  },
});
