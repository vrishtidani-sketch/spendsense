import React, { useState, useEffect } from "react";
import { getExpenses } from "./storage";
import { useFocusEffect } from "@react-navigation/native";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");
const CARD_W = width - 40;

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



const TREND_DATA = {
  "1W": { labels: ["M", "T", "W", "T", "F", "S", "S"], data: [820, 1400, 600, 1800, 950, 2300, 700] },
  "1M": { labels: ["W1", "W2", "W3", "W4"], data: [5200, 6800, 4900, 7900] },
  "3M": { labels: ["Apr", "May", "Jun"], data: [18000, 22000, 24800] },
  "1Y": { labels: ["Jul", "Aug", "Sep", "Oct"], data: [18000, 21000, 19500, 26000] },
};

// Custom bar chart (no external dep)
function BarChart({ data, labels, color }) {
  const max = Math.max(...data);
  const barW = (CARD_W - 48) / data.length - 8;
  return (
    <View style={{ paddingHorizontal: 4 }}>
      <View style={{ flexDirection: "row", alignItems: "flex-end", height: 100, gap: 8 }}>
        {data.map((val, i) => {
          const h = Math.max((val / max) * 100, 6);
          return (
            <View key={i} style={{ flex: 1, alignItems: "center" }}>
              <View
                style={{
                  width: "100%",
                  height: h,
                  borderRadius: 6,
                  overflow: "hidden",
                }}
              >
                <LinearGradient
                  colors={[color, color + "88"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  style={{ flex: 1 }}
                />
              </View>
            </View>
          );
        })}
      </View>
      <View style={{ flexDirection: "row", marginTop: 8, gap: 8 }}>
        {labels.map((l, i) => (
          <Text key={i} style={[styles.chartLabel, { flex: 1, textAlign: "center" }]}>{l}</Text>
        ))}
      </View>
    </View>
  );
}

// Donut ring (SVG-free custom)
function DonutRing({ categories }) {
  return (
    <View style={styles.donutWrap}>
      <View style={styles.donutOuter}>
        {categories.map((c, i) => (
          <View
            key={c.name}
            style={[
              styles.donutSegment,
              {
                backgroundColor: c.soft,
                borderColor: c.color,
                borderWidth: 2,
                flex: c.pct,
                marginHorizontal: 2,
                borderRadius: 4,
              },
            ]}
          />
        ))}
      </View>
      <View style={styles.donutLegend}>
        {categories.map((c) => (
          <View key={c.name} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: c.color }]} />
            <Text style={styles.legendText}>{c.name}</Text>
            <Text style={[styles.legendPct, { color: c.color }]}>{c.pct}%</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function AnalyticsScreen() {
  const [activeTab, setActiveTab] = useState("1W");
  const [expenses, setExpenses] = useState([]);

        const COLORS = {
          Food: T.mint,
          Travel: T.accent,
          Entertainment: T.violet,
          Academics: T.amber,
          Shopping: T.rose,
          Health: "#2DD4BF",
          Other: "#94A3B8",
        };

        const EMOJIS = {
          Food: "🍔",
          Travel: "🚕",
          Entertainment: "🎬",
          Academics: "📚",
          Shopping: "🛍️",
          Health: "💊",
          Other: "📦",
        };
  const trend = TREND_DATA[activeTab];

  const loadExpenses = async () => {
  const data = await getExpenses();
  setExpenses(data);
};

useFocusEffect(
  React.useCallback(() => {
    loadExpenses();
  }, [])
);

const totalSpent = expenses.reduce(
  (sum, item) => sum + Number(item.amount),
  0
);

const categoryTotals = {};

expenses.forEach((e) => {
  categoryTotals[e.category] =
    (categoryTotals[e.category] || 0) + Number(e.amount);
});

const categories = Object.keys(categoryTotals).map((name) => ({
  name,
  emoji: EMOJIS[name] || "📦",
  spent: categoryTotals[name],
  pct:
    totalSpent === 0
      ? 0
      : Math.round((categoryTotals[name] / totalSpent) * 100),
  color: COLORS[name] || "#5B8EF0",
}));

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerEyebrow}>JUNE 2025</Text>
          <Text style={styles.headerTitle}>Analytics</Text>
        </View>
        <View style={styles.headerIcon}>
          <Text style={{ fontSize: 20 }}>📊</Text>
        </View>
      </View>

      {/* Summary */}
      <LinearGradient
        colors={["#1A2D55", "#0F1A38"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.summaryCard}
      >
        <View style={styles.summaryGlow} />
        <Text style={styles.summaryLabel}>TOTAL SPENDING</Text>
        <Text style={styles.summaryAmount}>₹{totalSpent.toLocaleString()}</Text>
        <View style={styles.summaryStats}>
          <View style={styles.summaryStat}>
            <Text style={styles.summaryStatLabel}>MOM CHANGE</Text>
            <Text style={[styles.summaryStatVal, { color: T.rose }]}>▲ 8.4%</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.summaryStat}>
            <Text style={styles.summaryStatLabel}>SAVED</Text>
            <Text style={[styles.summaryStatVal, { color: T.mint }]}>₹3,200</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.summaryStat}>
            <Text style={styles.summaryStatLabel}>REMAINING</Text>
            <Text style={[styles.summaryStatVal, { color: T.accent }]}>₹5,000</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Spending trend */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Spending Trend</Text>
          <View style={styles.tabPill}>
            {["1W", "1M", "3M", "1Y"].map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.tabBtn, activeTab === t && styles.tabBtnActive]}
                onPress={() => setActiveTab(t)}
                activeOpacity={0.7}
              >
                <Text style={[styles.tabText, activeTab === t && styles.tabTextActive]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <BarChart data={trend.data} labels={trend.labels} color={T.accent} />
      </View>

      {/* Breakdown */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Breakdown</Text>
        <DonutRing categories={categories} />
      </View>

      {/* Category list */}
      <Text style={styles.sectionTitle}>By Category</Text>
      {categories.map((c) => (
        <View key={c.name} style={styles.catCard}>
          <View style={[styles.catIcon, { backgroundColor: c.soft }]}>
            <Text style={{ fontSize: 22 }}>{c.emoji}</Text>
          </View>
          <View style={styles.catBody}>
            <View style={styles.catTop}>
              <Text style={styles.catName}>{c.name}</Text>
              <Text style={[styles.catPct, { color: c.color }]}>{c.pct}%</Text>
            </View>
            <View style={styles.catBar}>
              <View style={[styles.catFill, { width: `${c.pct}%`, backgroundColor: c.color }]} />
            </View>
            <Text style={styles.catSpent}>₹{c.spent.toLocaleString()}</Text>
          </View>
        </View>
      ))}

      {/* AI insight card */}
      <View style={styles.insightCard}>
        <LinearGradient
          colors={["rgba(91,142,240,0.15)", "rgba(52,211,153,0.08)"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.insightIconRow}>
          <View style={styles.insightIcon}>
            <Text style={{ fontSize: 18 }}>💡</Text>
          </View>
          <Text style={styles.insightEyebrow}>AI INSIGHT</Text>
        </View>
        <Text style={styles.insightText}>
          Food takes up 40% of your budget. Cutting just ₹100/day could free up{" "}
          <Text style={{ color: T.mint, fontWeight: "700" }}>₹3,000</Text> a month.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: T.bg, paddingHorizontal: 20 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 56,
    marginBottom: 24,
  },
  headerEyebrow: {
    color: T.textMuted,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  headerTitle: {
    color: T.textPrimary,
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: T.accentSoft,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: T.border,
  },

  summaryCard: {
    borderRadius: 24,
    padding: 22,
    marginBottom: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(91,142,240,0.2)",
  },
  summaryGlow: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(91,142,240,0.06)",
    top: -50,
    right: -30,
  },
  summaryLabel: {
    color: "rgba(240,244,255,0.5)",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  summaryAmount: {
    color: T.textPrimary,
    fontSize: 38,
    fontWeight: "800",
    letterSpacing: -1,
    marginBottom: 20,
  },
  summaryStats: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  summaryStat: { flex: 1, alignItems: "center" },
  summaryStatLabel: {
    color: "rgba(240,244,255,0.4)",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  summaryStatVal: { fontSize: 15, fontWeight: "800" },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: "rgba(255,255,255,0.08)",
  },

  card: {
    backgroundColor: T.surface,
    borderRadius: 24,
    padding: 20,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: T.border,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  cardTitle: {
    color: T.textPrimary,
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 14,
  },
  tabPill: {
    flexDirection: "row",
    backgroundColor: T.card,
    borderRadius: 12,
    padding: 3,
    gap: 2,
  },
  tabBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9,
  },
  tabBtnActive: { backgroundColor: T.accent },
  tabText: { color: T.textMuted, fontSize: 11, fontWeight: "700" },
  tabTextActive: { color: "#fff" },

  chartLabel: { color: T.textMuted, fontSize: 10, fontWeight: "600" },

  donutWrap: { gap: 16 },
  donutOuter: {
    flexDirection: "row",
    height: 14,
    borderRadius: 7,
    overflow: "hidden",
    backgroundColor: T.card,
  },
  donutSegment: {},
  donutLegend: { gap: 10 },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendText: { color: T.textSecondary, fontSize: 13, flex: 1, fontWeight: "500" },
  legendPct: { fontSize: 14, fontWeight: "800" },

  sectionTitle: {
    color: T.textPrimary,
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: -0.3,
    marginBottom: 14,
    marginTop: 4,
  },
  catCard: {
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
  catIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  catBody: { flex: 1 },
  catTop: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  catName: { color: T.textPrimary, fontSize: 14, fontWeight: "700" },
  catPct: { fontSize: 15, fontWeight: "800" },
  catBar: {
    height: 4,
    backgroundColor: T.card,
    borderRadius: 2,
    marginBottom: 5,
    overflow: "hidden",
  },
  catFill: { height: "100%", borderRadius: 2 },
  catSpent: { color: T.textMuted, fontSize: 11, fontWeight: "500" },

  insightCard: {
    borderRadius: 22,
    padding: 20,
    marginTop: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(91,142,240,0.2)",
  },
  insightIconRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  insightIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: T.accentSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  insightEyebrow: {
    color: T.accent,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  insightText: {
    color: T.textSecondary,
    fontSize: 14,
    lineHeight: 22,
    fontWeight: "500",
  },
});
