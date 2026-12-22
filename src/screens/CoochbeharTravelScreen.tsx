import React from 'react';
import {Image, Linking, Pressable, StyleSheet, Text, View} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {ScrollView} from '../components/ScrollView';
import COOCHBEHAR from '../config/coochbeharTravel.json';
import {AppColors, useTheme} from '../theme/theme';

interface CoochbeharTravelScreenProps {
  onBack: () => void;
  onOpenContact: () => void;
}

const SERVICES = [
  {
    title: 'Domestic Group Tours',
    text: 'Carefully planned group departures across India, combining sightseeing, accommodation, transportation and meal arrangements according to the respective tour programme.',
  },
  {
    title: 'International Group Tours',
    text: 'Curated international travel experiences across Asia and beyond. Our international group departures are personally accompanied by members of our management team, ensuring personalised assistance and greater peace of mind throughout the journey.',
  },
  {
    title: 'Premium & Customised Holidays',
    text: 'Tailor-made travel experiences designed around individual preferences, budgets and travel requirements, with carefully selected accommodation, private transportation and personalised itineraries.',
  },
  {
    title: 'Corporate & Institutional Travel',
    text: 'Dedicated travel solutions for corporate organisations, business associates, schools, colleges, universities and other institutions, including incentive tours, educational excursions and organised group travel.',
  },
];

const REASONS = [
  'Trusted travel expertise since 1994.',
  'Family-managed business with personalised customer assistance.',
  'Owner-accompanied international group departures.',
  'Carefully planned domestic and international itineraries.',
  'Premium and customised holiday experiences.',
  'Established network of travel partners and service providers.',
  'Customer assistance throughout the travel journey.',
];

export const CoochbeharTravelScreen: React.FC<CoochbeharTravelScreenProps> = ({
  onBack,
  onOpenContact,
}) => {
  const {colors, isDark} = useTheme();
  const styles = makeStyles(colors, isDark);
  const whatsappUrl = `https://wa.me/${COOCHBEHAR.whatsapp}?text=${encodeURIComponent(
    'Hello Cooch Behar Travel, I would like to make a travel enquiry.',
  )}`;
  const details = [
    ['Legal Name', COOCHBEHAR.legalName],
    ['Registered Trade Name', COOCHBEHAR.tradeName],
    ['Business Constitution', COOCHBEHAR.businessType],
    ['GSTIN', COOCHBEHAR.gstin],
    ['Established', COOCHBEHAR.established],
    ['Country', 'India'],
  ];

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" style={styles.backButton} onPress={onBack}>
          <Feather name="arrow-left" size={21} color={colors.text} />
        </Pressable>
        <View style={styles.headerCopy}>
          <Text style={styles.headerTitle}>Coochbehar Travel</Text>
          <Text style={styles.headerSubtitle}>Your Trusted Travel Partner Since 1994</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <View style={styles.logoPanel}>
            <Image source={require('../assets/coochbehar-travel-logo.png')} style={styles.logo} resizeMode="contain" />
          </View>
          <Text style={styles.heroTitle}>Coochbehar Travel</Text>
          <Text style={styles.heroSubtitle}>Your Trusted Travel Partner Since 1994</Text>
          <Text style={styles.heroText}>
            Established in 1994, Coochbehar Travel is a family-managed travel organisation based in
            West Bengal, India. With over three decades of experience in the travel and tourism
            industry, we have built our reputation on trust, personalised service, professional travel
            management and enduring customer relationships.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>About Us</Text>
          <Text style={styles.bodyText}>
            What began as a traditional travel business has evolved into a comprehensive travel
            organisation offering domestic and international holidays, organised group departures,
            premium customised travel experiences, corporate travel solutions and educational tours.
          </Text>
          <Text style={styles.bodyText}>
            At Coochbehar Travel, we believe that travelling is not simply about visiting destinations —
            it is about discovering new experiences, creating beautiful memories and building meaningful
            connections.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Our Travel Services</Text>
          {SERVICES.map(service => (
            <View key={service.title} style={styles.service}>
              <Text style={styles.serviceTitle}>{service.title}</Text>
              <Text style={styles.bodyText}>{service.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Why Travel With Us?</Text>
          {REASONS.map(reason => (
            <View key={reason} style={styles.bulletRow}>
              <View style={styles.bullet} />
              <Text style={styles.bulletText}>{reason}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Our Vision</Text>
          <Text style={styles.bodyText}>
            Our vision is to combine generations of travel industry experience with modern technology
            to create a more accessible, transparent and personalised travel ecosystem.
          </Text>
          <Text style={styles.bodyText}>
            We aim to continually enhance the customer experience through digital innovation,
            professional travel planning and reliable service, while preserving the values and
            relationships that have defined Coochbehar Travel since 1994.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Our Association With Gantabyaa</Text>
          <Text style={styles.bodyText}>
            Gantabyaa is a modern digital travel brand associated with Coochbehar Travel, created to
            bring traditional travel expertise and technology-driven travel planning together.
          </Text>
          <Text style={styles.bodyText}>
            Through the Gantabyaa website and its digital platforms, travellers can explore destinations,
            discover tour packages and submit enquiries for personalised travel experiences.
          </Text>
          <Text style={styles.bodyText}>
            Cooch Behar Travel and Gantabyaa operate as associated but independently registered
            businesses, maintaining separate legal identities and GST registrations. The responsible
            service provider for each booking or transaction is identified in the relevant quotation,
            booking confirmation and invoice.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Registered Business Information</Text>
          {details.map(([label, value]) => (
            <View key={label} style={styles.detailRow}>
              <Text style={styles.detailLabel}>{label}</Text>
              <Text style={styles.detailValue}>{value}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Registered Office</Text>
          <View style={styles.addressRow}>
            <Feather name="map-pin" size={18} color={colors.primary} />
            <View style={styles.addressCopy}>
              {COOCHBEHAR.addressLines.map(line => (
                <Text key={line} style={styles.bodyText}>{line}</Text>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Official Contact Information</Text>
          <Pressable style={styles.contactRow} onPress={() => Linking.openURL(`tel:${COOCHBEHAR.phoneHref}`)}>
            <Feather name="phone" size={18} color={colors.primary} />
            <Text style={styles.contactText}>{COOCHBEHAR.phone}</Text>
          </Pressable>
          <Pressable style={styles.contactRow} onPress={() => Linking.openURL(`mailto:${COOCHBEHAR.email}`)}>
            <Feather name="mail" size={18} color={colors.primary} />
            <Text style={styles.contactText}>{COOCHBEHAR.email}</Text>
          </Pressable>
          <Pressable style={styles.whatsappButton} onPress={() => Linking.openURL(whatsappUrl)}>
            <Feather name="message-circle" size={18} color={colors.textLight} />
            <Text style={styles.whatsappText}>WhatsApp Enquiry</Text>
          </Pressable>
          <Text style={styles.associatedPlatform}>Associated Digital Travel Platform: www.gantabyaa.com</Text>
        </View>

        <View style={styles.closingCard}>
          <Text style={styles.closingTitle}>Coochbehar Travel — Your Trusted Travel Partner Since 1994.</Text>
          <Text style={styles.closingText}>Over three decades of trust. A new generation of travel experiences.</Text>
        </View>

        <Pressable style={styles.secondaryButton} onPress={onOpenContact}>
          <Text style={styles.secondaryButtonText}>Contact Us</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
};

const makeStyles = (colors: AppColors, isDark: boolean) => StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.bg},
  header: {flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: colors.bg},
  backButton: {width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, marginRight: 12},
  headerCopy: {flex: 1},
  headerTitle: {fontSize: 18, fontWeight: '900', color: colors.text},
  headerSubtitle: {fontSize: 11, color: colors.textSecondary, marginTop: 2},
  content: {padding: 16, paddingBottom: 35},
  hero: {
    backgroundColor: isDark ? colors.primaryDark : colors.card,
    borderWidth: isDark ? 0 : 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
  },
  logoPanel: {
    height: 115,
    borderRadius: 12,
    backgroundColor: isDark ? '#FFFFFF' : colors.surface,
    borderWidth: isDark ? 0 : 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    marginBottom: 16,
  },
  logo: {width: '100%', height: '100%'},
  heroTitle: {fontSize: 24, lineHeight: 31, fontWeight: '900', color: isDark ? colors.textLight : colors.text},
  heroSubtitle: {fontSize: 15, lineHeight: 22, fontWeight: '800', color: isDark ? colors.gold : colors.primary, marginTop: 4},
  heroText: {fontSize: 12, lineHeight: 19, color: isDark ? colors.textSecondary : colors.textSecondary, marginTop: 10},
  card: {backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 15, marginBottom: 12},
  sectionTitle: {fontSize: 14, fontWeight: '900', color: colors.text, marginBottom: 10},
  bodyText: {fontSize: 12, lineHeight: 19, color: colors.textSecondary, marginBottom: 8},
  service: {paddingTop: 10, borderTopWidth: 1, borderTopColor: colors.border, marginTop: 10},
  serviceTitle: {fontSize: 13, fontWeight: '900', color: colors.text, marginBottom: 4},
  bulletRow: {flexDirection: 'row', alignItems: 'flex-start', gap: 9, marginBottom: 8},
  bullet: {width: 6, height: 6, borderRadius: 3, backgroundColor: colors.gold, marginTop: 6},
  bulletText: {flex: 1, fontSize: 12, lineHeight: 19, color: colors.textSecondary},
  detailRow: {paddingVertical: 9, borderTopWidth: 1, borderTopColor: colors.border},
  detailLabel: {fontSize: 10, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: .6},
  detailValue: {fontSize: 13, lineHeight: 19, color: colors.text, fontWeight: '800', marginTop: 3},
  addressRow: {flexDirection: 'row', gap: 10},
  addressCopy: {flex: 1},
  contactRow: {flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10},
  contactText: {flex: 1, fontSize: 13, color: colors.text, fontWeight: '800'},
  whatsappButton: {marginTop: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.whatsappDark, borderRadius: 11, paddingVertical: 13},
  whatsappText: {fontSize: 13, color: colors.textLight, fontWeight: '900'},
  associatedPlatform: {fontSize: 11, lineHeight: 17, color: colors.textSecondary, marginTop: 10},
  closingCard: {backgroundColor: colors.primaryDark, borderRadius: 14, padding: 18, marginBottom: 12, alignItems: 'center'},
  closingTitle: {fontSize: 15, lineHeight: 22, fontWeight: '900', color: colors.textLight, textAlign: 'center'},
  closingText: {fontSize: 12, lineHeight: 18, color: colors.textSecondary, textAlign: 'center', marginTop: 7},
  secondaryButton: {borderWidth: 1, borderColor: colors.primary, borderRadius: 11, alignItems: 'center', paddingVertical: 13},
  secondaryButtonText: {fontSize: 13, color: colors.primary, fontWeight: '900'},
});
