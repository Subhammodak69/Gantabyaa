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
    subtitle: 'Last updated: December 22, 2026',
    sections: [
      {
        title: '1. Introduction and Applicability',
        text: 'Welcome to Gantabyaa. These Terms of Service govern use of the Gantabyaa website, mobile application and associated travel services. Gantabyaa is a registered sole proprietorship under Dibya Adhikary Chakraborty, GSTIN 19BXKPA2958M1ZY. Gantabyaa is associated with Cooch Behar Travel, separately registered under Lipika Chakraborty, GSTIN 19AGEPC8638A2ZL. Both businesses maintain independent legal identities, financial records and taxation registrations. The responsible business is identified in the relevant quotation, booking confirmation and invoice.',
      },
      {
        title: '2. Scope of Services',
        text: 'Services may include domestic group tours, international group departures, premium and luxury holidays, customised individual/family holidays, corporate and incentive travel, educational/institutional tours, accommodation, transportation, sightseeing, flight and railway ticketing assistance, visa/documentation assistance and associated travel services. Availability and inclusions are determined by the applicable tour programme or official quotation.',
      },
      {
        title: '3. Website and Mobile Application',
        text: 'The Gantabyaa platform enables users to explore destinations, browse packages, review departures and submit enquiries. Enquiries, account creation or quotation requests do not constitute confirmed bookings or guarantee availability. All bookings remain subject to availability, pricing, payment requirements and written confirmation.',
      },
      {
        title: '4. Quotations and Package Pricing',
        text: 'Quotations are based on prevailing availability and rates. Prices may vary by airline/railway fares, accommodation, dates, seasonal demand, transport, exchange rates, suppliers, taxes, visa requirements and customer changes. A quotation does not guarantee reservations unless stated otherwise. Validity, payment and pricing conditions are communicated in the quotation.',
      },
      {
        title: '5. Booking Confirmation',
        text: 'A booking is confirmed after acceptance of quotation and conditions, submission of traveller information, receipt of required payment and written confirmation from the responsible business. Confirmation documents may be sent by email, WhatsApp, app or authorised written channels. Customers should verify names, dates, accommodation and inclusions.',
      },
      {
        title: '6. Payment Terms',
        text: 'Payment schedules appear in the tour programme, quotation or confirmation. Payments may include enrollment/booking payment, advance reservation payment, instalments, international land package payments, final balance, taxes and statutory charges. Payments must be completed by communicated deadlines. Failure may result in cancellation or release of reserved services. Pay only through authorised methods and official bank details.',
      },
      {
        title: '7. International Tour Payments and Foreign Exchange',
        text: 'International packages may be priced in INR, USD or other currencies. INR and foreign currency components may have separate payment amounts and deadlines. Foreign exchange is handled under applicable regulations and disclosed exchange-rate mechanisms. Exchange adjustments, remittance charges and related costs will be communicated.',
      },
      {
        title: '8. Taxes and Statutory Charges',
        text: 'GST, TCS, government levies and statutory charges may apply. Applicable taxes shall be disclosed in quotations, booking documents or invoices. Review booking documents to determine included and separately payable charges.',
      },
      {
        title: '9. Package Inclusions and Exclusions',
        text: 'Each package is governed by its itinerary, quotation and stated inclusions/exclusions. Included services may cover accommodation, meals, transportation, sightseeing and travel assistance. Personal expenses, optional sightseeing, porter charges, extra meals, entry fees, activities, insurance, visa charges and other exclusions are payable separately.',
      },
      {
        title: '10. Group Tour Conditions',
        text: 'Fixed departure tours operate according to the confirmed itinerary and group arrangements. Participants must follow schedules, reporting times, meals and authorised representative instructions. Certain departures may require a minimum participant count. If a departure cannot operate, alternatives, rescheduling or refund options will be communicated. Owner-accompanied departures apply where expressly stated.',
      },
      {
        title: '11. Customised and Premium Holidays',
        text: 'Customised holidays are prepared around individual requirements. Accommodation, transport, sightseeing, meals and other services follow the confirmed itinerary and quotation. Post-confirmation changes may revise pricing or incur supplier charges and remain subject to availability and approval.',
      },
      {
        title: '12. Accommodation and Room Allocation',
        text: 'Accommodation follows the category and sharing arrangement stated in the package. Room availability, bedding, check-in/out and hotel policies remain subject to the hotel. Special requests such as room location, early/late check-in, connecting rooms or extra bedding are subject to availability and extra charge. Suitable comparable alternatives will be sought when changes become necessary.',
      },
      {
        title: '13. Transportation and Sightseeing',
        text: 'Transportation follows the confirmed itinerary and vehicle arrangement. Sightseeing may change due to weather, traffic, road closures, maintenance, local regulations or government instructions. Sequences may be rearranged for efficiency and safety. Optional services outside the itinerary are at the customer’s expense.',
      },
      {
        title: '14. Passports, Visas and Travel Documentation',
        text: 'Travellers are responsible for valid documents and accurate information, including passports, visas, government ID, entry permits, health documents and other authority requirements. Where assistance is included, reasonable support is provided, but visa approval, immigration clearance and entry remain under government authority and do not guarantee entry.',
      },
      {
        title: '15. Traveller Responsibilities',
        text: 'Travellers must provide accurate information, complete payments, arrive on time, carry valid documents, follow laws and instructions, respect fellow travellers and communities, disclose special assistance needs before departure, and safeguard personal belongings and documents.',
      },
      {
        title: '16. Travel Insurance',
        text: 'Customers are strongly encouraged to obtain suitable insurance for medical emergencies, interruptions, baggage loss and cancellations. Insurance is included only where expressly stated. Coverage and claims are governed by the insurer.',
      },
      {
        title: '17. Itinerary Changes and Unforeseen Circumstances',
        text: 'Travel may be affected by weather, natural disasters, flight/rail disruptions, political disturbances, strikes, restrictions, government advisories, closures, public health emergencies or other unforeseen circumstances. The responsible business will communicate changes and seek suitable alternatives. Additional expenditure, rescheduling and refunds follow applicable conditions, supplier policies and law.',
      },
      {
        title: '18. Cancellation, Modification and Refunds',
        text: 'Cancellation and modification requests must be submitted through authorised written channels. Charges and refund eligibility depend on cancellation date, package conditions, reserved/provided services, supplier charges and law. Read the detailed Cancellation and Refund Policy together with these Terms before making a payment.',
      },
      {
        title: '19. Third-Party Travel Services',
        text: 'Packages may involve airlines, hotels, transport operators, destination management companies, guides and other suppliers governed by their own terms and operational policies. The responsible business will exercise reasonable care in arranging services and assist with supplier issues. Statutory rights remain unaffected.',
      },
      {
        title: '20. Intellectual Property',
        text: 'Brand names, logos, photographs, tour descriptions, brochures, graphics and software are owned by or licensed to the respective business. Unauthorised commercial reproduction, modification, redistribution or misuse is prohibited.',
      },
      {
        title: '21. Acceptable Use of Digital Platforms',
        text: 'Users must not provide fraudulent information, attempt unauthorised access, interfere with platform functionality, misuse customer information, upload malicious/unlawful content or impersonate individuals/business representatives.',
      },
      {
        title: '22. Privacy and Personal Information',
        text: 'Personal information collection, processing and protection are governed by the Privacy Policy. Users should review that policy to understand how information is collected, used and protected.',
      },
      {
        title: '23. Amendments to Terms',
        text: 'Terms may be updated for operational, technology, service or legal changes. Updated terms will be published on the official website. Changes will not retrospectively alter agreed commercial conditions of confirmed bookings unless permitted by law or agreed with the customer.',
      },
      {
        title: '24. Grievance Redressal and Dispute Resolution',
        text: 'Customers may raise concerns through the official contact details of the responsible business. We endeavour to address grievances fairly and within applicable timelines. These Terms are governed by Indian law. Customers retain statutory rights to approach an appropriate court, consumer commission or competent authority.',
      },
      {
        title: '25. Official Business and Contact Information',
        text: 'GANTABYAA — Legal Name: Dibya Adhikary Chakraborty; GSTIN: 19BXKPA2958M1ZY; Sole Proprietorship; Registered Office: [Insert registered office address as per GST certificate]; Email: info@gantabyaa.com; Website: https://gantabyaa.com. COOCH BEHAR TRAVEL — Legal Name: Lipika Chakraborty; GSTIN: 19AGEPC8638A2ZL; Sole Proprietorship; Registered Office: Holding No. 97/15106, Yubraj Hotel Building, Stall 18, B.S. Road, Ward No. 20, Cooch Behar, West Bengal – 736101, India; Email: coochbehartravels2014@gmail.com; Phone & WhatsApp: +91 9932204885.',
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
