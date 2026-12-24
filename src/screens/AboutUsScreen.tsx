import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {ScrollView} from '../components/ScrollView';
import {AppColors, useColors} from '../theme/theme';

interface AboutUsScreenProps {
  onBack: () => void;
  onOpenAssociatedBusiness: () => void;
}

const OFFERINGS = [
  ['International Travel Experiences', 'Discover carefully curated international group departures, premium holidays and personalised travel experiences across the world.'],
  ['Domestic Holidays', "Explore India's diverse landscapes, cultural heritage, mountains, beaches and extraordinary destinations through thoughtfully planned travel programmes."],
  ['Premium & Luxury Travel', 'Experience refined holidays featuring carefully selected accommodation, exceptional experiences, comfortable transportation and personalised travel arrangements.'],
  ['Customised Holidays', 'Create your own journey with tailor-made itineraries designed around your interests, preferences, travel dates and budget. Whether it is a family holiday, honeymoon, private group tour or an exclusive luxury retreat, we endeavour to make every journey distinctive.'],
  ['Corporate & Institutional Travel', 'Professional travel solutions for corporate organisations, educational institutions, incentive groups and private organisations, tailored to their specific requirements.'],
  ['Digital Travel Planning', 'Discover destinations, explore available tour packages and connect with our travel team through the Gantabyaa digital platform.'],
];

const VALUES = [
  ['Trust', 'Building lasting relationships through transparency, integrity and dependable service.'],
  ['Personalisation', 'Recognising the unique preferences and expectations of every traveller.'],
  ['Quality', 'Delivering thoughtfully planned and carefully curated travel experiences.'],
  ['Innovation', 'Embracing technology to simplify and enhance the travel planning experience.'],
  ['Customer Commitment', 'Supporting travellers throughout their journey.'],
  ['Responsible Travel', 'Encouraging respect for local cultures, communities and the destinations we explore.'],
];

const DETAILS = [
  ['Registered Trade Name', 'GANTABYAA'],
  ['Legal Name', 'DIBYA ADHIKARY CHAKRABORTY'],
  ['Business Constitution', 'Sole Proprietorship'],
  ['GSTIN', '19BXKPA2958M1ZY'],
  ['Country', 'India'],
];

export const AboutUsScreen: React.FC<AboutUsScreenProps> = ({
  onBack,
  onOpenAssociatedBusiness,
}) => {
  const colors = useColors();
  const styles = makeStyles(colors);

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" style={styles.backButton} onPress={onBack}>
          <Feather name="arrow-left" size={21} color={colors.text} />
        </Pressable>
        <View style={styles.headerCopy}>
          <Text style={styles.headerTitle}>About Gantabyaa</Text>
          <Text style={styles.headerSubtitle}>Explore. Identify. Reinvent.</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>ABOUT GANTABYAA</Text>
          <Text style={styles.heroTitle}>Explore. Identify. Reinvent.</Text>
          <Text style={styles.heroText}>
            Gantabyaa is a new-generation digital travel brand that brings together traditional travel
            expertise, personalised service and modern technology to redefine the way people discover,
            plan and experience travel.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Who We Are</Text>
          <Text style={styles.bodyText}>
            Associated with Coochbehar Travel, an established travel organisation since 1994,
            Gantabyaa draws upon over three decades of industry experience while embracing the
            evolving needs of modern travellers.
          </Text>
          <Text style={styles.bodyText}>
            We believe that every traveller is different, and every journey deserves a personal touch.
            Our approach combines carefully curated travel experiences with digital convenience,
            allowing travellers to explore the world with greater confidence, comfort and flexibility.
          </Text>
        </View>

        <View style={styles.card}>
          <Feather name="bookmark" size={22} color={colors.primary} />
          <Text style={styles.sectionTitle}>Our Heritage. Our New Beginning.</Text>
          <Text style={styles.bodyText}>
            Coochbehar Travel has built its legacy through decades of customer trust, dedicated
            service, personalised assistance and practical travel industry experience.
          </Text>
          <Text style={styles.bodyText}>
            Gantabyaa represents a new chapter in that journey — an initiative to combine established
            travel expertise with technology, innovation and a more personalised approach to holiday
            planning. While our roots are built on experience, our future is driven by innovation.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>What We Offer</Text>
          {OFFERINGS.map(([title, text]) => (
            <View key={title} style={styles.item}>
              <Text style={styles.itemTitle}>{title}</Text>
              <Text style={styles.bodyText}>{text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Our Mission</Text>
          <Text style={styles.bodyText}>
            To simplify travel planning by combining trusted industry expertise, personalised customer
            service and modern technology, making meaningful travel experiences more accessible,
            convenient and enjoyable.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Our Vision</Text>
          <Text style={styles.bodyText}>
            To become a trusted technology-enabled travel brand, recognised for personalised
            experiences, premium travel services, digital innovation and long-term customer
            relationships.
          </Text>
          <Text style={styles.bodyText}>
            We aspire to build a comprehensive travel ecosystem that connects travellers with
            carefully curated experiences while continuously improving the quality, convenience and
            transparency of travel planning.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Our Core Values</Text>
          {VALUES.map(([title, text]) => (
            <View key={title} style={styles.valueItem}>
              <Text style={styles.itemTitle}>{title}</Text>
              <Text style={styles.bodyText}>{text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <View style={styles.associationHeading}>
            <Feather name="shield" size={22} color={colors.primary} />
            <Text style={styles.associationTitle}>Our Association With Coochbehar Travel</Text>
          </View>
          <Text style={styles.bodyText}>
            Gantabyaa and Cooch Behar Travel are associated businesses that combine established travel
            industry expertise with modern digital capabilities.
          </Text>
          <Text style={styles.bodyText}>
            Cooch Behar Travel, established in 1994, brings over three decades of experience in domestic
            and international tourism, organised group departures, customised holidays and institutional
            travel.
          </Text>
          <Text style={styles.bodyText}>
            Gantabyaa represents the digital evolution of this experience, with a focus on
            technology-enabled travel discovery, personalised holiday planning and premium travel
            experiences.
          </Text>
          <Text style={styles.bodyText}>
            Both businesses operate as separately registered proprietorships, maintaining independent
            legal identities, GST registrations and financial records. The responsible service provider
            for each booking or transaction will be identified in the applicable quotation, booking
            confirmation and invoice.
          </Text>
          <Pressable accessibilityRole="button" style={styles.associatedButton} onPress={onOpenAssociatedBusiness}>
            <Text style={styles.associatedButtonText}>Visit Coochbehar Travel</Text>
            <Feather name="arrow-right" size={17} color={colors.textLight} />
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Registered Business Information</Text>
          {DETAILS.map(([label, value]) => (
            <View key={label} style={styles.detailRow}>
              <Text style={styles.detailLabel}>{label}</Text>
              <Text style={styles.detailValue}>{value}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Official Contact Information</Text>
          <Text style={styles.bodyText}>Email: info@gantabyaa.com</Text>
          <Text style={styles.bodyText}>Website: https://gantabyaa.com</Text>
          <Text style={styles.bodyText}>Associated Travel Business: Cooch Behar Travel — Established 1994.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>A New Generation of Travel</Text>
          <Text style={styles.bodyText}>
            At Gantabyaa, we are not simply introducing another travel platform. We are working towards
            a more connected, personalised and technology-enabled travel experience.
          </Text>
          <Text style={styles.bodyText}>
            Our commitment is to preserve the trust built over generations while creating new
            possibilities for the travellers of tomorrow.
          </Text>
        </View>

        <View style={styles.closingCard}>
          <Text style={styles.closingTitle}>Rooted in decades of trust. Inspired by possibilities. Driven by innovation.</Text>
          <Text style={styles.closingText}>Gantabyaa — Explore. Identify. Reinvent.</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const makeStyles = (colors: AppColors) =>
  StyleSheet.create({
    screen: {flex: 1, backgroundColor: colors.bg},
    header: {flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: colors.bg},
    backButton: {width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, marginRight: 12},
    headerCopy: {flex: 1},
    headerTitle: {fontSize: 18, fontWeight: '900', color: colors.text},
    headerSubtitle: {fontSize: 11, color: colors.textSecondary, marginTop: 2},
    content: {padding: 16, paddingBottom: 35},
    hero: {backgroundColor: colors.primaryDark, borderRadius: 16, padding: 20, marginBottom: 14},
    eyebrow: {fontSize: 10, fontWeight: '900', letterSpacing: 1.6, color: colors.gold, marginBottom: 8},
    heroTitle: {fontSize: 25, lineHeight: 31, fontWeight: '900', color: colors.textLight},
    heroText: {fontSize: 13, lineHeight: 21, color: colors.textLight, opacity: 0.92, marginTop: 10},
    card: {backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 16, marginBottom: 12},
    sectionTitle: {fontSize: 15, fontWeight: '900', color: colors.text, marginBottom: 8},
    associationHeading: {flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8},
    associationTitle: {flex: 1, fontSize: 15, fontWeight: '900', color: colors.text},
    bodyText: {fontSize: 12, lineHeight: 20, color: colors.textSecondary, marginBottom: 8},
    item: {paddingTop: 10, borderTopWidth: 1, borderTopColor: colors.border, marginTop: 10},
    itemTitle: {fontSize: 13, fontWeight: '900', color: colors.text, marginBottom: 4},
    valueItem: {paddingVertical: 9, borderTopWidth: 1, borderTopColor: colors.border},
    detailRow: {paddingVertical: 9, borderTopWidth: 1, borderTopColor: colors.border},
    detailLabel: {fontSize: 10, fontWeight: '800', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: .6},
    detailValue: {fontSize: 13, lineHeight: 19, color: colors.text, fontWeight: '800', marginTop: 3},
    associatedButton: {flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.primary, borderRadius: 12, paddingVertical: 14, marginTop: 8},
    associatedButtonText: {fontSize: 13, color: colors.textLight, fontWeight: '900'},
    closingCard: {backgroundColor: colors.primaryDark, borderRadius: 14, padding: 18, marginBottom: 12, alignItems: 'center'},
    closingTitle: {fontSize: 15, lineHeight: 22, fontWeight: '900', color: colors.textLight, textAlign: 'center'},
    closingText: {fontSize: 12, lineHeight: 18, color: colors.gold, textAlign: 'center', marginTop: 7},
  });
