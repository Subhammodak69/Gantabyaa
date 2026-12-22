import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {ScrollView} from '../components/ScrollView';
import {AppColors, useColors} from '../theme/theme';

interface AboutUsScreenProps {
  onBack: () => void;
  onOpenAssociatedBusiness: () => void;
}

export const AboutUsScreen: React.FC<AboutUsScreenProps> = ({
  onBack,
  onOpenAssociatedBusiness,
}) => {
  const colors = useColors();
  const styles = makeStyles(colors);

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          style={styles.backButton}
          onPress={onBack}
        >
          <Feather name="arrow-left" size={21} color={colors.text} />
        </Pressable>
        <View style={styles.headerCopy}>
          <Text style={styles.headerTitle}>About Us</Text>
          <Text style={styles.headerSubtitle}>Our story and travel services</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>OUR STORY</Text>
          <Text style={styles.heroTitle}>About Gantabyaa</Text>
          <Text style={styles.heroText}>
            Gantabyaa creates curated domestic and international travel experiences, with a
            digital presence associated with Coochbehar Travel.
          </Text>
        </View>

        <View style={styles.card}>
          <Feather name="map" size={22} color={colors.primary} />
          <Text style={styles.sectionTitle}>Travel Experiences, Made Personal</Text>
          <Text style={styles.bodyText}>
            We help travellers discover and plan holidays with carefully selected destinations,
            tour packages and responsive support from enquiry to journey completion.
          </Text>
        </View>

        <View style={styles.card}>
          <Feather name="shield" size={22} color={colors.primary} />
          <Text style={styles.sectionTitle}>Clear Business Association</Text>
          <Text style={styles.bodyText}>
            Gantabyaa and Coochbehar Travel are associated for digital marketing and travel
            operations. They maintain separate legal identities, and the business that directly
            supplies a service and issues the invoice is responsible for that transaction.
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          style={styles.associatedButton}
          onPress={onOpenAssociatedBusiness}
        >
          <Text style={styles.associatedButtonText}>View Associated Business</Text>
          <Feather name="arrow-right" size={17} color={colors.textLight} />
        </Pressable>
      </ScrollView>
    </View>
  );
};

const makeStyles = (colors: AppColors) =>
  StyleSheet.create({
    screen: {flex: 1, backgroundColor: colors.bg},
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 13,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      backgroundColor: colors.bg,
    },
    backButton: {
      width: 38,
      height: 38,
      borderRadius: 19,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surface,
      marginRight: 12,
    },
    headerCopy: {flex: 1},
    headerTitle: {fontSize: 18, fontWeight: '900', color: colors.text},
    headerSubtitle: {fontSize: 11, color: colors.textSecondary, marginTop: 2},
    content: {padding: 16, paddingBottom: 35},
    hero: {
      backgroundColor: colors.primaryDark,
      borderRadius: 16,
      padding: 20,
      marginBottom: 14,
    },
    eyebrow: {
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 1.6,
      color: colors.gold,
      marginBottom: 8,
    },
    heroTitle: {
      fontSize: 25,
      lineHeight: 31,
      fontWeight: '900',
      color: colors.textLight,
    },
    heroText: {
      fontSize: 13,
      lineHeight: 21,
      color: colors.textSecondary,
      marginTop: 10,
    },
    card: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 14,
      padding: 16,
      marginBottom: 12,
    },
    sectionTitle: {
      fontSize: 15,
      fontWeight: '900',
      color: colors.text,
      marginTop: 10,
      marginBottom: 8,
    },
    bodyText: {fontSize: 12, lineHeight: 20, color: colors.textSecondary},
    associatedButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      backgroundColor: colors.primary,
      borderRadius: 12,
      paddingVertical: 14,
      marginTop: 2,
    },
    associatedButtonText: {
      fontSize: 13,
      color: colors.textLight,
      fontWeight: '900',
    },
  });
