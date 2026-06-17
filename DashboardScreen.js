import React, { useRef, useEffect, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { getExpenses } from "./storage";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

const T = {
  bg: "#080C14",
  surface: "#0F1824",
  card: "#141E2D",
  accent: "#5B8EF0",
  accentSoft: "rgba(91,142,240,0.12)",
  mint: "#34D399",
  mintSoft: "rgba(52,211,153,0.12)",
  amber: "#FBBF24",
  amberSoft: "rgba(251,191,36,0.12)",
  rose: "#F87171",
  roseSoft: "rgba(248,113,113,0.12)",
  violet: "#A78BFA",
  violetSoft: "rgba(167,139,250,0.12)",
  textPrimary: "#F0F4FF",
  textSecondary: "#8899B4",
  textMuted: "#4A5D78",
  border: "rgba(255,255,255,0.06)",
};

const TRANSACTIONS = [
  { emoji: "🍔", title: "Swiggy Order", sub: "Food · 2h ago", amount: -250, color: T.mint, soft: T.mintSoft },
  { emoji: "🚕", title: "Uber Ride", sub: "Travel · Yesterday", amount: -120, color: T.accent, soft: T.accentSoft },
  { emoji: "🎬", title: "Netflix", sub: "Entertainment · 3d ago", amount: -149, color: T.violet, soft: T.violetSoft },
  { emoji: "📚", title: "Udemy Course", sub: "Academics · 5d ago", amount: -499, color: T.amber, soft: T.amberSoft },
];

const QUICK_STATS = [
  { label: "Saved", value: "₹4.5k", change: "+12%", up: true },
  { label: "Spent", value: "₹5.2k", change: "+8%", up: false },
];

// Thin bar chart for spending week
function SpendBar({ height: h, active }) {
  return (
    <View style={{ alignItems: "center", gap: 4 }}>
      <View
        style={{
          width: active ? 10 : 8,
          height: Math.max(h, 8),
          borderRadius: 5,
          backgroundColor: active ? T.accent : T.surface,
          borderWidth: active ? 0 : 1,
          borderColor: T.border,
        }}
      />
    </View>
  );
}

const WEEK_BARS = [
  { h: 32, active: false },
  { h: 56, active: false },
  { h: 24, active: false },
  { h: 72, active: true },
  { h: 44, active: false },
  { h: 88, active: false },
  { h: 36, active: false },
];
const WEEK_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

export default function DashboardScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(16)).current;
  const [expenses, setExpenses] = useState([]);
  const BUDGET = 8000;

  useEffect(() => {
  Animated.parallel([
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }),
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }),
  ]).start();
}, []);

useFocusEffect(
  React.useCallback(() => {
    loadExpenses();
  }, [])
);

const loadExpenses = async () => {
  const data = await getExpenses();
  setExpenses(data);
};

const spent = expenses.reduce(
  (sum, item) => sum + Number(item.amount),
  0
);

const left = Math.max(0, BUDGET - spent);

const progress = Math.min(spent / BUDGET, 1);


  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 32 }}
    >
      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <View>
          <Text style={styles.greeting}>Good morning 👋</Text>
          <Text style={styles.name}>Vrishti</Text>
        </View>
        <TouchableOpacity style={styles.avatar}>
          <Text style={styles.avatarText}>V</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Budget hero card */}
      <Animated.View style={{ opacity: fadeAnim }}>
        <LinearGradient
          colors={["#1A2D55", "#0F1A38"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          {/* Decorative glow */}
          <View style={styles.cardGlow} />

          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroLabel}>MONTHLY BUDGET</Text>
              <Text style={styles.heroAmount}>₹{BUDGET.toLocaleString()}</Text>
            </View>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>June</Text>
            </View>
          </View>

          {/* Progress bar */}
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${Math.min(progress * 100,100)}%`}]}>
              <LinearGradient
                colors={["#5B8EF0", "#34D399"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={StyleSheet.absoluteFill}
              />
            </View>
          </View>

          <View style={styles.heroBottom}>
            <View>
              <Text style={styles.heroStatLabel}>Spent</Text>
              <Text style={styles.heroStatRed}>₹{spent.toLocaleString()}</Text>
            </View>
            <Text style={styles.heroPercent}>{spent === 0 ? "0%" : Math.round(progress * 100)}% used</Text>
            <View>
              <Text style={[styles.heroStatLabel, { textAlign: "right" }]}>Left</Text>
              <Text style={styles.heroStatGreen}>₹{left.toLocaleString()}</Text>
            </View>
          </View>
        </LinearGradient>
      </Animated.View>

      {/* Quick stats row */}
      <View style={styles.statsRow}>
        {QUICK_STATS.map((s) => (
          <View key={s.label} style={styles.statCard}>
            <Text style={styles.statLabel}>{s.label}</Text>
            <Text style={styles.statValue}>{s.value}</Text>
            <View style={[styles.statBadge, { backgroundColor: s.up ? T.mintSoft : T.roseSoft }]}>
              <Text style={[styles.statChange, { color: s.up ? T.mint : T.rose }]}>
                {s.up ? "▲" : "▼"} {s.change}
              </Text>
            </View>
          </View>
        ))}

        {/* Mini week chart */}
        <View style={[styles.statCard, { flex: 1.4 }]}>
          <Text style={styles.statLabel}>This week</Text>
          <View style={styles.miniChart}>
            {WEEK_BARS.map((b, i) => (
              <View key={i} style={styles.barWrap}>
                <SpendBar height={b.h * 0.55} active={b.active} />
                <Text style={[styles.barLabel, b.active && { color: T.accent }]}>
                  {WEEK_LABELS[i]}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Savings goal */}
      <TouchableOpacity style={styles.goalCard} activeOpacity={0.8}>
        <View style={styles.goalLeft}>
          <View style={styles.goalEmoji}>
            <Text style={{ fontSize: 22 }}>🏔️</Text>
          </View>
          <View>
            <Text style={styles.goalTitle}>Munnar Trip</Text>
            <Text style={styles.goalSub}>₹4,500 of ₹12,000 saved</Text>
          </View>
        </View>
        <View style={styles.goalRight}>
          <Text style={styles.goalPercent}>37%</Text>
          <View style={styles.goalTrack}>
            <View style={[styles.goalFill, { width: "37%" }]} />
          </View>
        </View>
      </TouchableOpacity>

      {/* Recent transactions */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent</Text>
        <TouchableOpacity>
          <Text style={styles.sectionLink}>See all →</Text>
        </TouchableOpacity>
      </View>

      {TRANSACTIONS.map((tx, i) => (
        <TouchableOpacity key={i} style={styles.txCard} activeOpacity={0.75}>
          <View style={[styles.txIcon, { backgroundColor: tx.soft }]}>
            <Text style={{ fontSize: 20 }}>{tx.emoji}</Text>
          </View>
          <View style={styles.txBody}>
            <Text style={styles.txTitle}>{tx.title}</Text>
            <Text style={styles.txSub}>{tx.sub}</Text>
          </View>
          <Text style={[styles.txAmount, { color: tx.color }]}>
            {tx.amount < 0 ? "-" : "+"}₹{Math.abs(tx.amount)}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: T.bg,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 56,
    marginBottom: 24,
  },
  greeting: {
    color: T.textMuted,
    fontSize: 13,
    fontWeight: "500",
    letterSpacing: 0.2,
  },
  name: {
    color: T.textPrimary,
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: -0.5,
    marginTop: 2,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: T.accentSoft,
    borderWidth: 1.5,
    borderColor: T.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: T.accent,
    fontSize: 16,
    fontWeight: "800",
  },
  heroCard: {
    borderRadius: 24,
    padding: 22,
    marginBottom: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(91,142,240,0.2)",
  },
  cardGlow: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(91,142,240,0.06)",
    top: -60,
    right: -40,
  },
  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  heroLabel: {
    color: "rgba(240,244,255,0.5)",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  heroAmount: {
    color: "#F0F4FF",
    fontSize: 36,
    fontWeight: "800",
    letterSpacing: -1,
  },
  heroBadge: {
    backgroundColor: "rgba(91,142,240,0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(91,142,240,0.3)",
  },
  heroBadgeText: {
    color: "#5B8EF0",
    fontSize: 12,
    fontWeight: "700",
  },
  progressTrack: {
    height: 6,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 3,
    marginBottom: 16,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 3,
    overflow: "hidden",
  },
  heroBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heroStatLabel: {
    color: "rgba(240,244,255,0.4)",
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 0.5,
    marginBottom: 3,
  },
  heroStatRed: {
    color: "#F87171",
    fontSize: 16,
    fontWeight: "700",
  },
  heroStatGreen: {
    color: "#34D399",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "right",
  },
  heroPercent: {
    color: "rgba(240,244,255,0.5)",
    fontSize: 12,
    fontWeight: "600",
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: T.surface,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: T.border,
  },
  statLabel: {
    color: T.textMuted,
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  statValue: {
    color: T.textPrimary,
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  statBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statChange: {
    fontSize: 11,
    fontWeight: "700",
  },
  miniChart: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 5,
    marginTop: 8,
  },
  barWrap: {
    alignItems: "center",
    gap: 4,
  },
  barLabel: {
    color: T.textMuted,
    fontSize: 9,
    fontWeight: "600",
  },
  goalCard: {
    backgroundColor: T.surface,
    borderRadius: 20,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 28,
    borderWidth: 1,
    borderColor: T.border,
  },
  goalLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    flex: 1,
  },
  goalEmoji: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: T.amberSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  goalTitle: {
    color: T.textPrimary,
    fontSize: 15,
    fontWeight: "700",
  },
  goalSub: {
    color: T.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  goalRight: {
    alignItems: "flex-end",
    gap: 8,
  },
  goalPercent: {
    color: T.amber,
    fontSize: 16,
    fontWeight: "800",
  },
  goalTrack: {
    width: 56,
    height: 4,
    backgroundColor: T.amberSoft,
    borderRadius: 2,
    overflow: "hidden",
  },
  goalFill: {
    height: "100%",
    backgroundColor: T.amber,
    borderRadius: 2,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: {
    color: T.textPrimary,
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: -0.3,
  },
  sectionLink: {
    color: T.accent,
    fontSize: 13,
    fontWeight: "600",
  },
  txCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: T.surface,
    borderRadius: 18,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: T.border,
    gap: 14,
  },
  txIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  txBody: {
    flex: 1,
  },
  txTitle: {
    color: T.textPrimary,
    fontSize: 15,
    fontWeight: "600",
  },
  txSub: {
    color: T.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  txAmount: {
    fontSize: 16,
    fontWeight: "700",
  },
});
