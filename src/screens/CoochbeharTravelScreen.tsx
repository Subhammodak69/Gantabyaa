import React from 'react';
import {Image, Linking, Pressable, StyleSheet, Text, View} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {ScrollView} from '../components/ScrollView';
import COOCHBEHAR from '../config/coochbeharTravel.json';
import {AppColors, useColors} from '../theme/theme';

interface CoochbeharTravelScreenProps {
  onBack: () => void;
  onOpenContact: () => void;
}

export const CoochbeharTravelScreen: React.FC<CoochbeharTravelScreenProps> = ({
  onBack,
  onOpenContact,
}) => {
  const colors = useColors();
  const styles = makeStyles(colors);
  const whatsappUrl = `https://wa.me/${COOCHBEHAR.whatsapp}?text=${encodeURIComponent(
    'Hello Cooch Behar Travel, I would like to make a travel enquiry.',
  )}`;

  const details = [
    ['Legal Name', COOCHBEHAR.legalName],
    ['Registered Trade Name', COOCHBEHAR.tradeName],
    ['Business Constitution', COOCHBEHAR.businessType],
    ['GSTIN', COOCHBEHAR.gstin],
    ['Established', COOCHBEHAR.established],
  ];

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" style={styles.backButton} onPress={onBack}>
          <Feather name="arrow-left" size={21} color={colors.text} />
        </Pressable>
        <View style={styles.headerCopy}>
          <Text style={styles.headerTitle}>About Coochbehar Travel</Text>
          <Text style={styles.headerSubtitle}>Official business information</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <View style={styles.logoPanel}>
            <Image source={require('../assets/coochbehar-travel-logo.png')} style={styles.logo} resizeMode="contain" />
          </View>
          <Text style={styles.heroTitle}>Coochbehar Travel – Your Trusted Travel Partner Since 1994</Text>
          <Text style={styles.heroText}>
            With more than 32 years of travel industry experience, Coochbehar Travel has built a trusted
            legacy of helping travellers plan dependable holidays, custom itineraries and memorable journeys.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Our Story</Text>
          <Text style={styles.bodyText}>
            Established in 1994, Coochbehar Travel is a sole proprietorship led by Lipika Chakraborty.
            Over 32+ years, the business has developed practical travel expertise and long-standing
            customer relationships across domestic and international travel planning.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Registered Business Details</Text>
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
          <Text style={styles.sectionTitle}>Official Contact</Text>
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
        </View>

        <View style={styles.associationCard}>
          <Feather name="shield" size={20} color={colors.primary} />
          <Text style={styles.associationTitle}>Gantabyaa Association</Text>
          <Text style={styles.associationText}>
            Coochbehar Travel and Gantabyaa are associated for digital presence and travel-related
            services, but remain separate legal and taxation identities. Each business is responsible
            for the services, transactions and tax records that it directly provides.
          </Text>
        </View>

        <Pressable style={styles.secondaryButton} onPress={onOpenContact}>
          <Text style={styles.secondaryButtonText}>Contact Us</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
};

const makeStyles = (colors: AppColors) => StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.bg},
  header: {flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: colors.bg},
  backButton: {width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, marginRight: 12},
  headerCopy: {flex: 1},
  headerTitle: {fontSize: 18, fontWeight: '900', color: colors.text},
  headerSubtitle: {fontSize: 11, color: colors.textSecondary, marginTop: 2},
  content: {padding: 16, paddingBottom: 35},
  hero: {backgroundColor: colors.primaryDark, borderRadius: 16, padding: 18, marginBottom: 14},
  logoPanel: {height: 115, borderRadius: 12, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', padding: 12, marginBottom: 16},
  logo: {width: '100%', height: '100%'},
  heroTitle: {fontSize: 21, lineHeight: 29, fontWeight: '900', color: colors.textLight},
  heroText: {fontSize: 12, lineHeight: 19, color: colors.textSecondary, marginTop: 9},
  card: {backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 15, marginBottom: 12},
  sectionTitle: {fontSize: 14, fontWeight: '900', color: colors.text, marginBottom: 10},
  bodyText: {fontSize: 12, lineHeight: 19, color: colors.textSecondary},
  detailRow: {paddingVertical: 9, borderTopWidth: 1, borderTopColor: colors.border},
  detailLabel: {fontSize: 10, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: .6},
  detailValue: {fontSize: 13, lineHeight: 19, color: colors.text, fontWeight: '800', marginTop: 3},
  addressRow: {flexDirection: 'row', gap: 10},
  addressCopy: {flex: 1},
  contactRow: {flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10},
  contactText: {flex: 1, fontSize: 13, color: colors.text, fontWeight: '800'},
  whatsappButton: {marginTop: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.whatsappDark, borderRadius: 11, paddingVertical: 13},
  whatsappText: {fontSize: 13, color: colors.textLight, fontWeight: '900'},
  associationCard: {backgroundColor: colors.primarySubtle, borderWidth: 1, borderColor: colors.primaryLight, borderRadius: 14, padding: 15, marginBottom: 12},
  associationTitle: {fontSize: 14, fontWeight: '900', color: colors.text, marginTop: 8},
  associationText: {fontSize: 12, lineHeight: 19, color: colors.textSecondary, marginTop: 5},
  secondaryButton: {borderWidth: 1, borderColor: colors.primary, borderRadius: 11, alignItems: 'center', paddingVertical: 13},
  secondaryButtonText: {fontSize: 13, color: colors.primary, fontWeight: '900'},
});
