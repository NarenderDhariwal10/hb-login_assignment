import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { BrandMark } from '../ui/BrandMark';

export function LoginScreen({ onLogin, loading, disabled, error, onDismissError }) {
  const { width } = useWindowDimensions();
  const compact = width < 820;

  return (
    <ScrollView
      contentContainerStyle={[styles.page, compact && styles.pageCompact]}
      bounces={false}
    >
      <View style={[styles.shell, compact && styles.shellCompact]}>
        <View style={[styles.story, compact && styles.storyCompact]}>
          <View style={styles.storyTop}>
            <BrandMark />
            <View style={styles.status}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>PRIVATE TEAM SPACE</Text>
            </View>
          </View>
          <View style={styles.storyCopy}>
            <Text style={styles.eyebrow}>GOOD WORK, BETTER TOGETHER</Text>
            <Text style={[styles.headline, compact && styles.headlineCompact]}>
              Your work{'\n'}has a place.
            </Text>
            <Text style={styles.description}>
              One thoughtful space for the people building what comes next at HB+.
            </Text>
            <View style={styles.note}>
              <View style={styles.noteIcon}>
                <MaterialCommunityIcons name="shield-lock-outline" size={18} color="#D8F37A" />
              </View>
              <View style={styles.noteCopy}>
                <Text style={styles.noteTitle}>A space just for our team</Text>
                <Text style={styles.noteText}>Sign in with your @hbplus.fit account.</Text>
              </View>
            </View>
          </View>
          <Text style={styles.footerLine}>BUILT AROUND THE PEOPLE WHO MOVE US.</Text>
          <View pointerEvents="none" style={styles.orbit}>
            <View style={styles.orbitInner} />
          </View>
        </View>

        <View style={[styles.formSide, compact && styles.formSideCompact]}>
          <View style={styles.form}>
            <Text style={styles.formEyebrow}>TEAM ACCESS</Text>
            <Text style={styles.title}>Welcome in.</Text>
            <Text style={styles.subtitle}>
              Use your work Google account to get to your workspace.
            </Text>

            {error ? (
              <View accessibilityRole="alert" style={styles.error}>
                <MaterialCommunityIcons name="alert-circle-outline" size={18} color="#9D3A32" />
                <Text style={styles.errorText}>{error}</Text>
                <Pressable
                  accessibilityLabel="Dismiss error"
                  onPress={onDismissError}
                  hitSlop={12}
                  style={styles.dismiss}
                >
                  <MaterialCommunityIcons name="close" size={17} color="#81534F" />
                </Pressable>
              </View>
            ) : null}

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Continue with Google"
              accessibilityState={{ disabled: disabled || loading, busy: loading }}
              disabled={disabled || loading}
              onPress={onLogin}
              style={({ pressed }) => [
                styles.googleButton,
                pressed && !disabled && !loading && styles.googleButtonPressed,
                (disabled || loading) && styles.googleButtonDisabled,
              ]}
            >
              {loading ? (
                <ActivityIndicator color="#18211E" />
              ) : (
                <>
                  <View style={styles.googleIcon}>
                    <Text style={styles.googleG}>G</Text>
                  </View>
                  <Text style={styles.googleText}>Continue with Google</Text>
                  <MaterialCommunityIcons name="arrow-top-right" size={17} color="#26332E" />
                </>
              )}
            </Pressable>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>A NOTE ON ACCESS</Text>
              <View style={styles.dividerLine} />
            </View>
            <View style={styles.accessNote}>
              <MaterialCommunityIcons
                name="domain"
                size={17}
                color="#60716A"
                style={styles.accessIcon}
              />
              <Text style={styles.accessText}>
                Access is reserved for verified <Text style={styles.domain}>@hbplus.fit</Text>{' '}
                accounts.
              </Text>
            </View>
            <Text style={styles.privacy}>
              Your account details are used only to secure access to this workspace.
            </Text>
          </View>

          <View style={styles.formFooter}>
            <Text style={styles.formFooterText}>NEED A HAND?</Text>
            <Text style={styles.formFooterLink}>Ask your workspace administrator</Text>
          </View>
        </View>
      </View>
      <Text style={styles.mobileFooter}>HB+ WORKSPACE  ·  PRIVATE BY DESIGN</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flexGrow: 1,
    minHeight: '100%',
    backgroundColor: '#F0F2EC',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 36,
  },
  pageCompact: { padding: 0 },
  shell: {
    width: '100%',
    maxWidth: 1180,
    minHeight: 680,
    maxHeight: 820,
    flexDirection: 'row',
    overflow: 'hidden',
    borderRadius: 28,
    backgroundColor: '#FFFEFB',
    shadowColor: '#19241F',
    shadowOpacity: 0.1,
    shadowRadius: 34,
    shadowOffset: { width: 0, height: 18 },
    elevation: 8,
  },
  shellCompact: {
    minHeight: '100%',
    maxHeight: undefined,
    flexDirection: 'column',
    borderRadius: 0,
    shadowOpacity: 0,
    elevation: 0,
  },
  story: {
    flex: 1.05,
    backgroundColor: '#18241F',
    paddingHorizontal: 48,
    paddingTop: 43,
    paddingBottom: 35,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  storyCompact: {
    flex: 0,
    paddingHorizontal: 25,
    paddingTop: 28,
    paddingBottom: 31,
    minHeight: 330,
  },
  storyTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1,
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#34433C',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 11,
  },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#D5F36A' },
  statusText: { color: '#D1D8D2', fontSize: 8, fontWeight: '700', letterSpacing: 1 },
  storyCopy: { maxWidth: 410, zIndex: 1, marginTop: 28, marginBottom: 38 },
  eyebrow: { color: '#CDE77A', fontSize: 10, fontWeight: '700', letterSpacing: 1.8 },
  headline: {
    marginTop: 18,
    color: '#F8F9F4',
    fontSize: 64,
    lineHeight: 68,
    letterSpacing: -3.2,
    fontWeight: '600',
  },
  headlineCompact: { fontSize: 48, lineHeight: 50, letterSpacing: -2.2, marginTop: 13 },
  description: {
    maxWidth: 350,
    color: '#B1BDB6',
    fontSize: 15,
    lineHeight: 24,
    marginTop: 18,
  },
  note: { flexDirection: 'row', alignItems: 'center', marginTop: 34, gap: 13 },
  noteIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#2A3931',
    alignItems: 'center',
    justifyContent: 'center',
  },
  noteCopy: { gap: 4 },
  noteTitle: { color: '#F3F4EF', fontSize: 12, fontWeight: '600' },
  noteText: { color: '#A8B4AC', fontSize: 11 },
  footerLine: { color: '#839087', fontSize: 8, letterSpacing: 1.4, zIndex: 1 },
  orbit: {
    position: 'absolute',
    width: 340,
    height: 340,
    borderRadius: 170,
    borderColor: '#24352C',
    borderWidth: 1,
    right: -210,
    bottom: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbitInner: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderColor: '#27372E',
    borderWidth: 1,
  },
  formSide: {
    flex: 0.95,
    paddingHorizontal: 48,
    paddingTop: 66,
    paddingBottom: 34,
    justifyContent: 'space-between',
  },
  formSideCompact: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 39,
    paddingBottom: 25,
    minHeight: 440,
  },
  form: { width: '100%', maxWidth: 390, alignSelf: 'center' },
  formEyebrow: { color: '#6E7D74', fontSize: 9, fontWeight: '700', letterSpacing: 1.8 },
  title: {
    color: '#1C2823',
    fontSize: 38,
    fontWeight: '600',
    letterSpacing: -1.6,
    marginTop: 15,
  },
  subtitle: { color: '#69746F', fontSize: 13, lineHeight: 21, marginTop: 8, maxWidth: 310 },
  googleButton: {
    minHeight: 54,
    marginTop: 36,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#DDE2DC',
    backgroundColor: '#FFFFFF',
  },
  googleButtonPressed: { backgroundColor: '#F4F6F1', borderColor: '#BAC5BC' },
  googleButtonDisabled: { opacity: 0.58 },
  googleIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#F1F4EE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleG: { color: '#4285F4', fontSize: 14, fontWeight: '800' },
  googleText: { color: '#26332E', fontSize: 13, fontWeight: '600', flex: 1, marginLeft: 12 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 34 },
  dividerLine: { height: 1, backgroundColor: '#E8EBE5', flex: 1 },
  dividerText: { color: '#929B94', fontSize: 8, letterSpacing: 1.2, fontWeight: '700' },
  accessNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 14,
    borderRadius: 12,
    marginTop: 18,
    backgroundColor: '#F4F6F0',
  },
  accessIcon: { marginTop: 1 },
  accessText: { color: '#56635B', fontSize: 11, lineHeight: 18, flex: 1 },
  domain: { color: '#27382F', fontWeight: '700' },
  privacy: { textAlign: 'center', color: '#8C968F', fontSize: 10, lineHeight: 16, marginTop: 17 },
  error: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    padding: 12,
    marginTop: 22,
    backgroundColor: '#FFF2EF',
    borderColor: '#F0D2CB',
    borderWidth: 1,
    borderRadius: 11,
  },
  errorText: { flex: 1, color: '#873A32', fontSize: 11, lineHeight: 17 },
  dismiss: { marginTop: -1 },
  formFooter: { alignSelf: 'center', alignItems: 'center', marginTop: 30, gap: 8 },
  formFooterText: { color: '#8B958E', fontSize: 8, letterSpacing: 1.4, fontWeight: '700' },
  formFooterLink: { color: '#4C5B52', fontSize: 10 },
  mobileFooter: { display: 'none' },
});
