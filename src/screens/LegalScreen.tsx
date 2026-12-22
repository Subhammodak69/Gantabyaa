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
    subtitle: 'Last updated: December 22, 2026',
    sections: [
      {
        title: '1. Introduction',
        text: 'Gantabyaa respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, process, store, share and protect personal information when you access the Gantabyaa website, mobile application or associated travel services. Gantabyaa is a registered sole proprietorship under Dibya Adhikary Chakraborty, GSTIN 19BXKPA2958M1ZY. Gantabyaa is associated with Cooch Behar Travel, separately registered under Lipika Chakraborty, GSTIN 19AGEPC8638A2ZL. Both businesses maintain independent legal identities and taxation records.',
      },
      {
        title: '2. Information We Collect',
        text: 'We may collect personal and contact information including name, mobile/WhatsApp number, email address and correspondence address; account information including registered mobile number, profile, authentication and OTP verification data; travel information including destinations, dates, traveller count, accommodation preferences, budget, enquiries, booking history and special requirements; booking and identification information including passport, government ID, visa, names, ages and nationality where necessary; and technical information including IP address, device/browser, app version, pages viewed, referral sources, interactions and diagnostic data.',
      },
      {
        title: '3. How We Collect Information',
        text: 'We may receive information through website and mobile registration, OTP authentication, tour enquiry and customised travel forms, WhatsApp, email and telephone communications, social media advertising and enquiry forms, offline enquiries and booking procedures, and information provided during confirmed travel arrangements. We may also receive relevant information from authorised travel partners and service providers.',
      },
      {
        title: '4. How We Use Your Information',
        text: 'Information may be used to create and manage accounts, verify identity and contact details, respond to enquiries, prepare itineraries and quotations, process bookings, maintain records, communicate confirmations and updates, coordinate suppliers, personalise recommendations, improve platform functionality, measure marketing performance, prevent fraud and unauthorised access, and meet legal, accounting and regulatory obligations. Consent will be obtained where required.',
      },
      {
        title: '5. Marketing and Promotional Communications',
        text: 'With your consent, we may contact you through WhatsApp, email, SMS, telephone or mobile push notifications about tour departures, destination recommendations, special offers, travel announcements and relevant updates. You may withdraw consent using unsubscribe options, removal requests or direct contact. Withdrawal does not affect essential communications about existing enquiries, confirmed bookings or ongoing travel arrangements.',
      },
      {
        title: '6. Cookies, Analytics and Advertising',
        text: 'Our website and application may use cookies and similar technologies for functionality, user experience, login sessions and interaction analysis. Analytics and advertising technologies may evaluate visits, destination and package interest, campaign performance, enquiry sources and registrations. Optional tracking is subject to applicable consent requirements. Users can manage cookie preferences, device permissions and notification settings.',
      },
      {
        title: '7. Sharing of Personal Information',
        text: 'We may share information with airlines, transportation providers, hotels, destination management companies, local tour operators and guides, visa/documentation providers, technology and authentication providers, communication/customer support platforms, analytics and advertising providers where applicable, and government/regulatory authorities where legally required. Gantabyaa and Cooch Behar Travel may share relevant information for authorised enquiries, booking coordination and support. We do not sell personal information.',
      },
      {
        title: '8. Payments and Financial Information',
        text: 'Relevant transaction information may be maintained for booking confirmation, accounting, reconciliation and regulatory purposes. Use only authorised payment methods communicated by the responsible registered business. We do not request banking passwords, card PINs or payment authentication OTPs. Third-party payment providers may apply their own privacy policies.',
      },
      {
        title: '9. Data Security',
        text: 'We adopt reasonable technical and organisational measures to protect personal information against unauthorised access, misuse, disclosure, alteration and loss, including access controls, secure communication, restricted permissions and security reviews. Access is limited to authorised personnel and providers where necessary. No internet platform or electronic storage system can guarantee absolute security.',
      },
      {
        title: '10. Data Retention',
        text: 'Personal information is retained only as long as necessary for its purpose, requested services and applicable legal obligations. Retention periods vary by operational, accounting, security and regulatory requirements. Information no longer required will be securely deleted or anonymised. Certain booking, financial and legally required records may be retained after deletion requests where legally or legitimately required.',
      },
      {
        title: '11. Account Deletion and Personal Data Removal',
        text: 'Gantabyaa mobile users may request permanent account and personal information deletion through the account deletion option in the app, the dedicated website deletion request page, or email to our privacy contact. We may verify identity before processing. Upon successful processing, the account and associated information will be deleted except where retention is required for legal, financial, security or legitimate dispute-resolution purposes.',
      },
      {
        title: '12. Your Privacy Rights',
        text: 'Subject to applicable laws, you may request access to personal information, correction of inaccurate information, deletion of eligible information, withdrawal of applicable consent, opt-out from promotions or raise privacy concerns. We may verify identity before fulfilling access or deletion requests.',
      },
      {
        title: '13. Children’s Privacy',
        text: 'Account registration and independent booking services are intended for individuals aged 18 or above. Information relating to children may be collected where necessary for family holidays, educational tours or authorised arrangements through parents, legal guardians or authorised representatives. We do not knowingly collect children’s information for unrelated promotional purposes.',
      },
      {
        title: '14. International Travel and Data Transfers',
        text: 'For international travel arrangements, relevant traveller information may be shared with airlines, hotels, destination management companies, immigration authorities and authorised providers outside India where necessary for requested services and in accordance with applicable privacy requirements.',
      },
      {
        title: '15. External Websites and Third-Party Services',
        text: 'Our website and application may contain links to external websites, communication platforms and third-party services. External platforms operate under their own privacy policies and terms. Review those policies before sharing personal information.',
      },
      {
        title: '16. Changes to This Privacy Policy',
        text: 'We may update this policy to reflect changes in services, technologies, business practices or legal requirements. Revised policies will be published on our official website with an updated revision date. Additional notice or consent may be provided for material changes.',
      },
      {
        title: '17. Privacy Queries and Grievances',
        text: 'GANTABYAA — Legal Name: Dibya Adhikary Chakraborty; GSTIN: 19BXKPA2958M1ZY; Email: info@gantabyaa.com; Website: https://gantabyaa.com. COOCH BEHAR TRAVEL — Legal Name: Lipika Chakraborty; GSTIN: 19AGEPC8638A2ZL; Registered Office: Holding No. 97/15106, Yubraj Hotel Building, Stall 18, B.S. Road, Ward No. 20, Cooch Behar, West Bengal – 736101, India; Email: coochbehartravels2014@gmail.com; Phone: +91 9932204885.',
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
