import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {ScrollView} from '../components/ScrollView';
import {AppColors, useColors} from '../theme/theme';

export type LegalScreenKind = 'privacy' | 'terms' | 'cancellation';

interface LegalScreenProps {
  kind: LegalScreenKind;
  onBack: () => void;
  onOpenContact: () => void;
}

const CONTENT: Record<LegalScreenKind, {title: string; subtitle: string; sections: {title: string; text: string}[]}> = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How we handle personal information',
    sections: [
      {
        title: 'Business Responsibility',
        text: 'Gantabyaa and Coochbehar Travel are separate legal and taxation identities. The business that directly provides the service and appears on the confirmation or invoice is responsible for information collected for that service.',
      },
      {
        title: 'Information We Collect',
        text: 'We may collect your name, phone number, email address, travel preferences, booking details, identity documents where required, payment references and messages submitted through the app.',
      },
      {
        title: 'How We Use Information',
        text: 'Information is used to process enquiries and bookings, communicate itinerary updates, provide support, meet tax and regulatory requirements, improve the app and send marketing only where consent has been given.',
      },
      {
        title: 'Sharing and Security',
        text: 'Information is shared only with hotels, airlines, transport operators, payment providers and service providers needed to fulfil a service. Reasonable technical and organisational safeguards are used to protect information.',
      },
      {
        title: 'Your Choices',
        text: 'You may request access, correction or deletion of your information, subject to legal retention requirements. You may opt out of marketing communications at any time.',
      },
      {
        title: 'Contact',
        text: 'Use the Contact Us screen to reach the responsible business. Coochbehar Travel can be contacted at coochbehartravels2014@gmail.com or +91 9932204885.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Service, booking and payment terms',
    sections: [
      {
        title: 'Acceptance',
        text: 'By using this app or booking a tour, package or service through Gantabyaa or Coochbehar Travel, you agree to these terms and the applicable Privacy Policy.',
      },
      {
        title: 'Separate Business Identities',
        text: 'Gantabyaa and Coochbehar Travel maintain separate legal and taxation identities. The business named on your booking confirmation, invoice or payment record is responsible for that service and transaction.',
      },
      {
        title: 'Bookings and Payments',
        text: 'A booking is confirmed only after the required booking details and payment have been received. Pricing, availability and inclusions are subject to the confirmation issued by the responsible business.',
      },
      {
        title: 'Cancellations and Changes',
        text: 'Cancellation, refund, amendment and supplier-charge terms are governed by the confirmation issued by the responsible business and the applicable Cancellation & Refund Policy.',
      },
      {
        title: 'Travel Responsibilities',
        text: 'Travellers are responsible for valid passports, visas, permits, health documents and travel eligibility. Itineraries may change because of weather, safety, transport or circumstances beyond reasonable control.',
      },
      {
        title: 'Contact',
        text: 'Use the Contact Us screen for support. For Coochbehar Travel services, contact coochbehartravels2014@gmail.com or +91 9932204885.',
      },
    ],
  },
  cancellation: {
    title: 'Cancellation & Refund',
    subtitle: 'Cancellation and refund responsibilities',
    sections: [
      {
        title: 'Responsible Business',
        text: 'Cancellation and refund terms are determined by the registered business that supplied the service and appears on the invoice or booking confirmation. Gantabyaa and Coochbehar Travel maintain separate legal and taxation identities.',
      },
      {
        title: 'Submit a Request',
        text: 'Send a written cancellation request with your booking reference, traveller name and cancellation date to the contact details shown on your confirmation.',
      },
      {
        title: 'Supplier Charges',
        text: 'Refunds may be reduced by non-refundable deposits, airline or hotel penalties, permit charges and other third-party costs. The applicable charges are confirmed by the responsible business.',
      },
      {
        title: 'Refund Processing',
        text: 'Approved refunds are returned to the original payment method where possible. Processing time depends on the payment provider and supplier. The responsible business provides the refund status and record.',
      },
      {
        title: 'Contact',
        text: 'Use the Contact Us screen or contact Coochbehar Travel at coochbehartravels2014@gmail.com or +91 9932204885 for Coochbehar Travel bookings.',
      },
    ],
  },
};

export const LegalScreen: React.FC<LegalScreenProps> = ({kind, onBack, onOpenContact}) => {
  const colors = useColors();
  const styles = makeStyles(colors);
  const content = CONTENT[kind];

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" style={styles.backButton} onPress={onBack}>
          <Feather name="arrow-left" size={21} color={colors.text} />
        </Pressable>
        <View style={styles.headerCopy}>
          <Text style={styles.headerTitle}>{content.title}</Text>
          <Text style={styles.headerSubtitle}>{content.subtitle}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.notice}>
          <Feather name="shield" size={20} color={colors.primary} />
          <Text style={styles.noticeText}>
            Gantabyaa and Coochbehar Travel remain separate legal and taxation identities. The
            responsible business is the one named on your confirmation or invoice.
          </Text>
        </View>

        {content.sections.map(section => (
          <View key={section.title} style={styles.card}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionText}>{section.text}</Text>
          </View>
        ))}

        <Pressable style={styles.contactButton} onPress={onOpenContact}>
          <Text style={styles.contactButtonText}>Contact the Responsible Business</Text>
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
  notice: {flexDirection: 'row', gap: 10, backgroundColor: colors.primarySubtle, borderWidth: 1, borderColor: colors.primaryLight, borderRadius: 14, padding: 15, marginBottom: 12},
  noticeText: {flex: 1, fontSize: 12, lineHeight: 19, color: colors.textSecondary},
  card: {backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 15, marginBottom: 12},
  sectionTitle: {fontSize: 14, fontWeight: '900', color: colors.text, marginBottom: 7},
  sectionText: {fontSize: 12, lineHeight: 19, color: colors.textSecondary},
  contactButton: {borderWidth: 1, borderColor: colors.primary, borderRadius: 11, alignItems: 'center', paddingVertical: 13},
  contactButtonText: {fontSize: 13, color: colors.primary, fontWeight: '900'},
});
