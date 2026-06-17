import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const { width, height } = Dimensions.get("window");

const T = {
  bg: "#080C14",
  surface: "#0F1824",
  card: "#141E2D",
  accent: "#5B8EF0",
  accentSoft: "rgba(91,142,240,0.12)",
  mint: "#34D399",
  mintSoft: "rgba(52,211,153,0.12)",
  textPrimary: "#F0F4FF",
  textSecondary: "#8899B4",
  textMuted: "#4A5D78",
  border: "rgba(91,142,240,0.15)",
};

const FEATURES = [
  { icon: "◈", label: "Smart budgeting" },
  { icon: "◉", label: "AI-powered insights" },
  { icon: "◎", label: "Real-time tracking" },
];

export default function LoginScreen({ setLoggedIn }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(32)).current;
  const scaleAnim = useRef(new Animated.Value(0.94)).current;
  const dotAnim1 = useRef(new Animated.Value(0)).current;
  const dotAnim2 = useRef(new Animated.Value(0)).current;
  const dotAnim3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 700, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
    ]).start();

    // Stagger the feature dots
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      await delay(400);
      Animated.timing(dotAnim1, { toValue: 1, duration: 400, useNativeDriver: true }).start();
      await delay(150);
      Animated.timing(dotAnim2, { toValue: 1, duration: 400, useNativeDriver: true }).start();
      await delay(150);
      Animated.timing(dotAnim3, { toValue: 1, duration: 400, useNativeDriver: true }).start();
    })();
  }, []);

  const dotAnims = [dotAnim1, dotAnim2, dotAnim3];

  return (
    <View style={styles.root}>
      {/* Background orbs */}
      <View style={styles.orb1} />
      <View style={styles.orb2} />

      <Animated.View
        style={[
          styles.inner,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
          },
        ]}
      >
        {/* Logo mark */}
        <View style={styles.logoWrap}>
          <LinearGradient
            colors={["#5B8EF0", "#34D399"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoGrad}
          >
            <Text style={styles.logoIcon}>₹</Text>
          </LinearGradient>
        </View>

        {/* Wordmark */}
        <Text style={styles.wordmark}>SpendSense</Text>
        <Text style={styles.tagline}>
          Your money, finally{" "}
          <Text style={styles.taglineAccent}>under control.</Text>
        </Text>

        {/* Feature pills */}
        <View style={styles.features}>
          {FEATURES.map((f, i) => (
            <Animated.View
              key={f.label}
              style={[styles.featurePill, { opacity: dotAnims[i] }]}
            >
              <Text style={styles.featureIcon}>{f.icon}</Text>
              <Text style={styles.featureLabel}>{f.label}</Text>
            </Animated.View>
          ))}
        </View>

        {/* CTA */}
        <TouchableOpacity
          style={styles.ctaBtn}
          onPress={() => setLoggedIn(true)}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={["#5B8EF0", "#4A7DE8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.ctaGrad}
          >
            <Text style={styles.ctaText}>Continue with Google</Text>
            <Text style={styles.ctaArrow}>→</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.legal}>
          By continuing, you agree to our{" "}
          <Text style={styles.legalLink}>Terms</Text> &{" "}
          <Text style={styles.legalLink}>Privacy Policy</Text>
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: T.bg,
    alignItems: "center",
    justifyContent: "center",
  },
  orb1: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: "rgba(91,142,240,0.07)",
    top: -80,
    right: -100,
  },
  orb2: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "rgba(52,211,153,0.06)",
    bottom: 40,
    left: -80,
  },
  inner: {
    width: "100%",
    paddingHorizontal: 32,
    alignItems: "center",
  },
  logoWrap: {
    marginBottom: 28,
    shadowColor: "#5B8EF0",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 8,
  },
  logoGrad: {
    width: 72,
    height: 72,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  logoIcon: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "800",
  },
  wordmark: {
    color: T.textPrimary,
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -1,
    marginBottom: 10,
  },
  tagline: {
    color: T.textSecondary,
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 40,
  },
  taglineAccent: {
    color: T.accent,
    fontWeight: "700",
  },
  features: {
    width: "100%",
    gap: 10,
    marginBottom: 44,
  },
  featurePill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: T.surface,
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: T.border,
    gap: 12,
  },
  featureIcon: {
    color: T.accent,
    fontSize: 16,
  },
  featureLabel: {
    color: T.textSecondary,
    fontSize: 14,
    fontWeight: "500",
  },
  ctaBtn: {
    width: "100%",
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: "#5B8EF0",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 6,
    marginBottom: 20,
  },
  ctaGrad: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    gap: 8,
  },
  ctaText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  ctaArrow: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 18,
  },
  legal: {
    color: T.textMuted,
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
  },
  legalLink: {
    color: T.textSecondary,
  },
});
