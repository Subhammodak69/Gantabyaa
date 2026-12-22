import React from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { AuthUser, deleteAccount, deleteAccountData, requestOtp } from '../api/tourApi';
import { useAppDialog } from '../components/AppDialog';
import { ScrollView } from '../components/ScrollView';
import { useTheme } from '../theme/theme';
import { NavScreen } from '../types';
import { showApiError } from '../utils/toast';

type DeletionMode = 'account' | 'data';

interface Props {
  mode: DeletionMode;
  user: AuthUser | null;
  onNavigate: (screen: NavScreen) => void;
  onLogout: (all?: boolean) => void;
}

export const AccountDeletionScreen: React.FC<Props> = ({ mode, user, onNavigate, onLogout }) => {
  const { colors, isDark } = useTheme();
  const styles = makeStyles(colors, isDark);
  const { showDialog } = useAppDialog();
  const [otpVisible, setOtpVisible] = React.useState(false);
  const [otp, setOtp] = React.useState('');
  const [sendingOtp, setSendingOtp] = React.useState(false);
  const [deleting, setDeleting] = React.useState(false);
  const [deliveryTarget, setDeliveryTarget] = React.useState('');
  const identifier = user?.mobile || user?.email || '';
  const isAccountDeletion = mode === 'account';

  const handleStart = async () => {
    if (!identifier) {
      showApiError(new Error('No account identifier is available.'), 'Could not start deletion.');
      return;
    }
    const confirmed = await showDialog({
      title: isAccountDeletion ? 'Delete account permanently?' : 'Delete account data?',
      message: isAccountDeletion
        ? 'This permanently removes your account and associated app data. This cannot be undone.'
        : 'This clears your profile, wishlist, reviews, documents, enquiry details and points while keeping your account active.',
      variant: 'warning',
      confirmText: 'Continue',
      cancelText: 'Cancel',
    });
    if (!confirmed) return;
    setSendingOtp(true);
    try {
      const response = await requestOtp(identifier, isAccountDeletion ? 'DELETE_ACCOUNT' : 'DELETE_ACCOUNT_DATA');
      const otpData = response.data;
      setDeliveryTarget(otpData?.delivery_identifier || identifier);
      setOtp('');
      setOtpVisible(true);
    } catch (error) {
      showApiError(error, 'Could not send verification code.');
    } finally {
      setSendingOtp(false);
    }
  };

  const handleConfirm = async () => {
    if (!otp.trim() || !identifier || deleting) return;
    setDeleting(true);
    try {
      if (isAccountDeletion) {
        await deleteAccount({ identifier, otp: otp.trim(), purpose: 'DELETE_ACCOUNT' });
      } else {
        await deleteAccountData({ identifier, otp: otp.trim(), purpose: 'DELETE_ACCOUNT_DATA' });
      }
      setOtpVisible(false);
      await showDialog({
        title: isAccountDeletion ? 'Account deleted' : 'Account data deleted',
        message: isAccountDeletion
          ? 'Your account and associated app data have been removed.'
          : 'Your personal profile and app data have been cleared. Your account remains active.',
        variant: 'success',
      });
      onLogout(true);
    } catch (error) {
      showApiError(error, 'We could not verify that code. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => onNavigate('profile_details')} accessibilityLabel="Back to profile details">
          <Feather name="arrow-left" size={22} color={colors.text} />
        </Pressable>
        <View style={styles.headerCopy}>
          <Text style={styles.title}>{isAccountDeletion ? 'Delete account' : 'Delete account data'}</Text>
          <Text style={styles.subtitle}>
            {isAccountDeletion ? 'Permanent account removal' : 'Clear personal data, keep account'}
          </Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.hero, isAccountDeletion ? styles.dangerHero : styles.dataHero]}>
          <Feather name={isAccountDeletion ? 'trash-2' : 'database'} size={28} color={isAccountDeletion ? colors.danger : colors.primary} />
          <Text style={styles.heroTitle}>{isAccountDeletion ? 'Permanent account deletion' : 'Personal data deletion'}</Text>
          <Text style={styles.heroText}>
            {isAccountDeletion
              ? 'Your account will be deactivated and you will be signed out from all devices.'
              : 'Your account stays active, but personal profile and app data will be cleared.'}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>What will be removed</Text>
        <View style={styles.card}>
          {(isAccountDeletion
            ? ['Your account and login access', 'Profile, trips, documents and enquiries', 'Wishlist, reviews and travel points']
            : ['Profile picture, address and emergency contact', 'Wishlist, reviews, documents and travel points', 'Enquiry details and linked visitor telemetry']
          ).map(item => (
            <View key={item} style={styles.bulletRow}>
              <Feather name="check" size={16} color={colors.danger} />
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.notice}>
          <Feather name="alert-triangle" size={18} color={colors.danger} />
          <Text style={styles.noticeText}>
            {isAccountDeletion
              ? 'This action cannot be undone. Legal or financial records may be retained where required.'
              : 'Your email or mobile number remains associated with the account so it can still be used for sign-in.'}
          </Text>
        </View>

        <Pressable
          style={[styles.deleteButton, sendingOtp && styles.buttonDisabled]}
          onPress={handleStart}
          disabled={sendingOtp}
        >
          {sendingOtp ? <ActivityIndicator color="#fff" /> : (
            <Text style={styles.deleteButtonText}>{isAccountDeletion ? 'Delete account' : 'Delete account data'}</Text>
          )}
        </Pressable>
      </ScrollView>

      <Modal visible={otpVisible} transparent animationType="fade" onRequestClose={() => { if (!deleting) setOtpVisible(false); }}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
          <Pressable style={styles.modalBackdrop} onPress={() => !deleting && setOtpVisible(false)} />
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Verify deletion</Text>
            <Text style={styles.modalSubtitle}>Enter the verification code sent to {deliveryTarget || identifier}.</Text>
            <TextInput
              style={styles.otpInput}
              keyboardType="number-pad"
              value={otp}
              onChangeText={setOtp}
              placeholder="Enter 6-digit code"
              placeholderTextColor={colors.textMuted}
              maxLength={6}
              editable={!deleting}
              autoFocus
              textAlign="center"
            />
            <View style={styles.modalActions}>
              <Pressable style={styles.cancelButton} onPress={() => setOtpVisible(false)} disabled={deleting}>
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[styles.confirmButton, (!otp.trim() || deleting) && styles.buttonDisabled]}
                onPress={handleConfirm}
                disabled={!otp.trim() || deleting}
              >
                {deleting ? <ActivityIndicator color="#fff" size="small" /> : <Text style={styles.confirmText}>Confirm</Text>}
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
};

const makeStyles = (colors: ReturnType<typeof useTheme>['colors'], isDark: boolean) => StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: { alignItems: 'center', flexDirection: 'row', paddingHorizontal: 18, paddingTop: 16 },
  backButton: { alignItems: 'center', backgroundColor: colors.card, borderRadius: 12, height: 42, justifyContent: 'center', width: 42 },
  headerCopy: { flex: 1, marginLeft: 12 },
  title: { color: colors.text, fontSize: 20, fontWeight: '800' },
  subtitle: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
  content: { padding: 18, paddingBottom: 40 },
  hero: { borderRadius: 18, borderWidth: 1, padding: 20 },
  dangerHero: { backgroundColor: isDark ? 'rgba(220,38,38,.12)' : '#fff1f2', borderColor: isDark ? 'rgba(220,38,38,.35)' : '#fecdd3' },
  dataHero: { backgroundColor: isDark ? 'rgba(37,99,235,.12)' : '#eff6ff', borderColor: isDark ? 'rgba(37,99,235,.35)' : '#bfdbfe' },
  heroTitle: { color: colors.text, fontSize: 18, fontWeight: '800', marginTop: 12 },
  heroText: { color: colors.textSecondary, fontSize: 13, lineHeight: 20, marginTop: 6 },
  sectionTitle: { color: colors.text, fontSize: 14, fontWeight: '800', marginBottom: 10, marginTop: 22 },
  card: { backgroundColor: colors.card, borderColor: colors.border, borderRadius: 16, borderWidth: 1, paddingHorizontal: 16 },
  bulletRow: { alignItems: 'center', flexDirection: 'row', paddingVertical: 13 },
  bulletText: { color: colors.textSecondary, flex: 1, fontSize: 13, marginLeft: 10 },
  notice: { alignItems: 'flex-start', backgroundColor: isDark ? 'rgba(220,38,38,.12)' : '#fff7ed', borderRadius: 14, flexDirection: 'row', marginTop: 16, padding: 14 },
  noticeText: { color: colors.textSecondary, flex: 1, fontSize: 12, lineHeight: 18, marginLeft: 10 },
  deleteButton: { alignItems: 'center', backgroundColor: colors.danger, borderRadius: 14, height: 52, justifyContent: 'center', marginTop: 22 },
  deleteButtonText: { color: '#fff', fontSize: 14, fontWeight: '800' },
  buttonDisabled: { opacity: .55 },
  modalOverlay: { alignItems: 'center', flex: 1, justifyContent: 'center', padding: 20 },
  modalBackdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,.6)' },
  modalCard: { backgroundColor: colors.card, borderColor: colors.border, borderRadius: 18, borderWidth: 1, padding: 22, width: '100%' },
  modalTitle: { color: colors.text, fontSize: 18, fontWeight: '800', textAlign: 'center' },
  modalSubtitle: { color: colors.textSecondary, fontSize: 12, lineHeight: 18, marginBottom: 16, marginTop: 6, textAlign: 'center' },
  otpInput: { borderColor: colors.border, borderRadius: 12, borderWidth: 1, color: colors.text, fontSize: 20, padding: 12 },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 16 },
  cancelButton: { alignItems: 'center', borderColor: colors.border, borderRadius: 12, borderWidth: 1, flex: 1, height: 46, justifyContent: 'center' },
  cancelText: { color: colors.textSecondary, fontWeight: '700' },
  confirmButton: { alignItems: 'center', backgroundColor: colors.danger, borderRadius: 12, flex: 1, height: 46, justifyContent: 'center' },
  confirmText: { color: '#fff', fontWeight: '800' },
});
