import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { BrandMark } from '../ui/BrandMark';

export function DashboardScreen({ name, email, compact, loading, onLogout }) {
  const firstName = name.trim().split(/\s+/)[0] || 'there';
  const initial = name.trim().charAt(0).toUpperCase() || 'H';

  return (
    <View style={styles.page}>
      <View style={[styles.nav, compact && styles.navCompact]}>
        <BrandMark />
        {!compact && (
          <View style={styles.navLinks}>
            <Text style={styles.navActive}>Overview</Text>
            <Text style={styles.navLink}>Your team</Text>
            <Text style={styles.navLink}>Resources</Text>
          </View>
        )}
        <View style={styles.account}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
          {!compact && (
            <View style={styles.accountText}>
              <Text style={styles.accountName}>{name}</Text>
              <Text style={styles.accountEmail}>{email}</Text>
            </View>
          )}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Sign out"
            onPress={onLogout}
            disabled={loading}
            style={styles.logout}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#59665F" />
            ) : (
              <MaterialCommunityIcons name="logout-variant" size={19} color="#59665F" />
            )}
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.greeting}>
          <View style={styles.pill}>
            <View style={styles.pillDot} />
            <Text style={styles.pillText}>YOUR TEAM SPACE</Text>
          </View>
          <Text style={[styles.heading, compact && styles.headingCompact]}>
            Good to have you,{'\n'}
            <Text style={styles.headingName}>{firstName}.</Text>
          </Text>
          <Text style={styles.subheading}>
            This is your home base. Make yourself at home.
          </Text>
        </View>

        <View style={[styles.cards, compact && styles.cardsCompact]}>
          <View style={styles.welcomeCard}>
            <View style={styles.welcomeTop}>
              <View style={styles.welcomeIcon}>
                <MaterialCommunityIcons name="creation" size={21} color="#26382D" />
              </View>
              <Text style={styles.cardKicker}>A FRESH START</Text>
            </View>
            <Text style={styles.welcomeTitle}>The good stuff starts here.</Text>
            <Text style={styles.welcomeCopy}>
              Your HB+ workspace is ready. Keep an eye out for team updates, shared resources,
              and the little things that help us do our best work.
            </Text>
            <View style={styles.cardRule} />
            <View style={styles.welcomeBottom}>
              <Text style={styles.welcomeBottomText}>Made for the people who make HB+.</Text>
              <MaterialCommunityIcons name="arrow-bottom-right" size={18} color="#53634C" />
            </View>
            <View pointerEvents="none" style={styles.cardOrbit} />
          </View>

          <View style={styles.sideCard}>
            <Text style={styles.cardKicker}>YOUR ACCOUNT</Text>
            <Text style={styles.sideTitle}>All set.</Text>
            <Text style={styles.sideCopy}>You’re signed in with your verified work account.</Text>
            <View style={styles.verified}>
              <MaterialCommunityIcons name="check-circle" size={17} color="#58814A" />
              <Text style={styles.verifiedText}>Official account</Text>
            </View>
            <View style={styles.identity}>
              <View style={styles.identityAvatar}>
                <Text style={styles.identityInitial}>{initial}</Text>
              </View>
              <View style={styles.identityCopy}>
                <Text numberOfLines={1} style={styles.identityName}>{name}</Text>
                <Text numberOfLines={1} style={styles.identityEmail}>{email}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.bottomNote}>
          <MaterialCommunityIcons name="lock-outline" size={15} color="#718077" />
          <Text style={styles.bottomNoteText}>Your workspace is private to the HB+ team.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F5F6F1' },
  nav: {
    height: 78,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 42,
    backgroundColor: '#FFFEFB',
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECE6',
  },
  navCompact: { height: 68, paddingHorizontal: 20 },
  navLinks: { flexDirection: 'row', gap: 34, marginLeft: 60, flex: 1 },
  navActive: { color: '#26352D', fontSize: 12, fontWeight: '700' },
  navLink: { color: '#758078', fontSize: 12 },
  account: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: '#E6EDD9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#48613D', fontSize: 13, fontWeight: '700' },
  accountText: { gap: 3, marginRight: 6 },
  accountName: { color: '#27332D', fontSize: 11, fontWeight: '600' },
  accountEmail: { color: '#7D8780', fontSize: 9 },
  logout: { width: 37, height: 37, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  content: { width: '100%', maxWidth: 1040, alignSelf: 'center', padding: 48, paddingBottom: 36 },
  greeting: { marginBottom: 32 },
  pill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 20,
    backgroundColor: '#E9EFDE',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  pillDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#74904F' },
  pillText: { color: '#586B49', fontSize: 8, fontWeight: '700', letterSpacing: 1.1 },
  heading: {
    color: '#24312A',
    fontSize: 48,
    lineHeight: 54,
    letterSpacing: -2.4,
    fontWeight: '500',
    marginTop: 17,
  },
  headingCompact: { fontSize: 38, lineHeight: 43, letterSpacing: -1.8 },
  headingName: { color: '#758B57' },
  subheading: { color: '#78827B', fontSize: 13, marginTop: 11 },
  cards: { flexDirection: 'row', gap: 18, alignItems: 'stretch' },
  cardsCompact: { flexDirection: 'column' },
  welcomeCard: {
    flex: 1.55,
    minHeight: 300,
    backgroundColor: '#E5EDDA',
    borderRadius: 21,
    padding: 27,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  welcomeTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  welcomeIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#D2E0C0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardKicker: { color: '#76836D', fontSize: 8, letterSpacing: 1.4, fontWeight: '700' },
  welcomeTitle: {
    color: '#26342B',
    fontSize: 25,
    lineHeight: 31,
    letterSpacing: -0.8,
    fontWeight: '600',
    marginTop: 30,
  },
  welcomeCopy: { color: '#657365', fontSize: 12, lineHeight: 20, marginTop: 11, maxWidth: 430 },
  cardRule: { height: 1, backgroundColor: '#D2DDC8', marginTop: 27, marginBottom: 14 },
  welcomeBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  welcomeBottomText: { color: '#52624C', fontSize: 10, fontWeight: '500' },
  cardOrbit: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 1,
    borderColor: '#D7E3CB',
    right: -105,
    top: 42,
  },
  sideCard: {
    flex: 0.9,
    minHeight: 300,
    backgroundColor: '#FFFEFB',
    borderWidth: 1,
    borderColor: '#E8EBE5',
    borderRadius: 21,
    padding: 25,
  },
  sideTitle: { color: '#26342D', fontSize: 24, fontWeight: '600', letterSpacing: -0.7, marginTop: 27 },
  sideCopy: { color: '#77817A', fontSize: 11, lineHeight: 18, marginTop: 7 },
  verified: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 18 },
  verifiedText: { color: '#58714F', fontSize: 10, fontWeight: '600' },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: '#EBEEE8',
    marginTop: 23,
    paddingTop: 16,
  },
  identityAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#E9EFDE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  identityInitial: { color: '#526A43', fontSize: 12, fontWeight: '700' },
  identityCopy: { flex: 1, gap: 4 },
  identityName: { color: '#38453D', fontSize: 10, fontWeight: '600' },
  identityEmail: { color: '#828D84', fontSize: 9 },
  bottomNote: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, marginTop: 25 },
  bottomNoteText: { color: '#78847C', fontSize: 10 },
});
