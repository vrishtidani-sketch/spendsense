import React, { useState } from "react";
import { addExpense } from "./storage";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  FlatList,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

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
  teal: "#2DD4BF",
  tealSoft: "rgba(45,212,191,0.12)",
  textPrimary: "#F0F4FF",
  textSecondary: "#8899B4",
  textMuted: "#4A5D78",
  border: "rgba(255,255,255,0.06)",
  borderFocus: "rgba(91,142,240,0.4)",
};

const CATEGORIES = [
  { label: "Food", emoji: "🍔", sub: "Meals, groceries, snacks", soft: T.mintSoft, color: T.mint },
  { label: "Travel", emoji: "🚕", sub: "Cab, bus, metro, fuel", soft: T.accentSoft, color: T.accent },
  { label: "Entertainment", emoji: "🎬", sub: "Movies, OTT, events", soft: T.violetSoft, color: T.violet },
  { label: "Academics", emoji: "📚", sub: "Books, courses, fees", soft: T.amberSoft, color: T.amber },
  { label: "Shopping", emoji: "🛍️", sub: "Clothes, accessories", soft: T.roseSoft, color: T.rose },
  { label: "Health", emoji: "💊", sub: "Medicine, gym, clinic", soft: T.tealSoft, color: T.teal },
  { label: "Other", emoji: "📦", sub: "Miscellaneous", soft: "rgba(74,93,120,0.15)", color: T.textMuted },
];

const PAYMENT_METHODS = [
  { label: "UPI", emoji: "📱" },
  { label: "Cash", emoji: "💵" },
  { label: "Card", emoji: "💳" },
];

const QUICK_AMOUNTS = [100, 250, 500, 1000];

function getDateStr(d) {
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
function getTimeStr(d) {
  return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
}

function CategoryModal({ visible, onSelect, onClose, selected }) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <View style={styles.sheet}>
          <View style={styles.sheetHandle} />
          <Text style={styles.sheetTitle}>Category</Text>
          <FlatList
            data={CATEGORIES}
            keyExtractor={(item) => item.label}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const isActive = selected?.label === item.label;
              return (
                <TouchableOpacity
                  style={[styles.catRow, isActive && styles.catRowActive]}
                  onPress={() => { onSelect(item); onClose(); }}
                  activeOpacity={0.7}
                >
                  <View style={[styles.catEmoji, { backgroundColor: item.soft }]}>
                    <Text style={{ fontSize: 22 }}>{item.emoji}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.catName}>{item.label}</Text>
                    <Text style={styles.catSub}>{item.sub}</Text>
                  </View>
                  {isActive && (
                    <View style={[styles.checkCircle, { backgroundColor: item.soft }]}>
                      <Text style={{ color: item.color, fontSize: 12, fontWeight: "800" }}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

export default function AddExpenseScreen({ navigation }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(null);
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [note, setNote] = useState("");
  const [payMethod, setPayMethod] = useState("UPI");
  const [noteFocused, setNoteFocused] = useState(false);
  const now = new Date();

  async function handleSave() {
  try {
    console.log("Button Pressed");

    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert("Missing amount");
      return;
    }

    if (!category) {
      Alert.alert("Select category");
      return;
    }

    const expense = {
      amount: Number(amount),
      category: category.label,
      emoji: category.emoji,
      note,
      payment: payMethod,
      date: new Date().toISOString(),
    };

    console.log(expense);

    await addExpense(expense);

    console.log("Saved Successfully");

    Alert.alert("Success", "Expense Saved!");

  } catch (e) {
    console.log("ERROR:", e);
    Alert.alert("Error", JSON.stringify(e));
  }
}

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: T.bg }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 48 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation?.goBack?.()}
            activeOpacity={0.7}
          >
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Add Expense</Text>
          </View>
          <TouchableOpacity style={styles.saveHeaderBtn} onPress={handleSave} activeOpacity={0.8}>
            <Text style={styles.saveHeaderText}>Save</Text>
          </TouchableOpacity>
        </View>

        {/* Amount hero */}
        <View style={styles.amountCard}>
          <Text style={styles.amountLabel}>HOW MUCH?</Text>
          <View style={styles.amountRow}>
            <Text style={styles.currencySymbol}>₹</Text>
            <TextInput
              style={styles.amountInput}
              placeholder="0"
              placeholderTextColor={T.textMuted}
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              returnKeyType="done"
            />
          </View>
          {amount !== "" && (
            <Text style={styles.amountWords}>
              {parseFloat(amount) >= 1000
                ? `₹${(parseFloat(amount) / 1000).toFixed(1)}K`
                : ""}{" "}
              added to tracker
            </Text>
          )}
          <View style={styles.divider} />
          <View style={styles.quickRow}>
            {QUICK_AMOUNTS.map((q) => (
              <TouchableOpacity
                key={q}
                style={[styles.quickChip, amount === String(q) && styles.quickChipActive]}
                onPress={() => setAmount(String(q))}
                activeOpacity={0.7}
              >
                <Text style={[styles.quickText, amount === String(q) && styles.quickTextActive]}>
                  ₹{q >= 1000 ? `${q / 1000}k` : q}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Category */}
        <Text style={styles.fieldLabel}>Category</Text>
        <TouchableOpacity
          style={[styles.dropdown, category && { borderColor: category.color + "40" }]}
          onPress={() => setCatModalOpen(true)}
          activeOpacity={0.8}
        >
          <View style={[styles.dropdownIcon, { backgroundColor: category?.soft ?? "rgba(74,93,120,0.12)" }]}>
            <Text style={{ fontSize: 22 }}>{category?.emoji ?? "❓"}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.dropdownText, !category && { color: T.textMuted }]}>
              {category?.label ?? "Select a category"}
            </Text>
            {category && <Text style={styles.dropdownSub}>{category.sub}</Text>}
          </View>
          <Text style={{ color: T.textMuted, fontSize: 16 }}>›</Text>
        </TouchableOpacity>

        {/* Date / Time */}
        <View style={styles.dateRow}>
          <View style={[styles.datePill, styles.datePillActive]}>
            <Text style={styles.datePillLabel}>📅  Date</Text>
            <Text style={styles.datePillVal}>{getDateStr(now)}</Text>
          </View>
          <View style={styles.datePill}>
            <Text style={styles.datePillLabel}>🕐  Time</Text>
            <Text style={styles.datePillVal}>{getTimeStr(now)}</Text>
          </View>
        </View>

        {/* Payment method */}
        <Text style={styles.fieldLabel}>Payment Method</Text>
        <View style={styles.payRow}>
          {PAYMENT_METHODS.map((p) => {
            const isActive = payMethod === p.label;
            return (
              <TouchableOpacity
                key={p.label}
                style={[styles.payChip, isActive && styles.payChipActive]}
                onPress={() => setPayMethod(p.label)}
                activeOpacity={0.7}
              >
                <Text style={styles.payEmoji}>{p.emoji}</Text>
                <Text style={[styles.payLabel, isActive && styles.payLabelActive]}>{p.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Note */}
        <Text style={styles.fieldLabel}>
          Note <Text style={{ color: T.textMuted, fontSize: 11, fontWeight: "400", textTransform: "none" }}>(optional)</Text>
        </Text>
        <TextInput
          style={[styles.noteInput, noteFocused && styles.noteInputFocused]}
          placeholder="e.g. Dinner at Barbeque Nation…"
          placeholderTextColor={T.textMuted}
          value={note}
          onChangeText={setNote}
          multiline
          numberOfLines={3}
          textAlignVertical="top"
          onFocus={() => setNoteFocused(true)}
          onBlur={() => setNoteFocused(false)}
        />

        {/* CTA */}
        <TouchableOpacity style={styles.cta} onPress={handleSave} activeOpacity={0.85}>
          <LinearGradient
            colors={["#5B8EF0", "#4A7DE8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.ctaGrad}
          >
            <Text style={styles.ctaText}>Save Expense</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity
  style={{
    marginTop: 20,
    backgroundColor: "#222",
    padding: 15,
    borderRadius: 12,
  }}
  onPress={async () => {
    const { getExpenses } = await import("./storage");
    console.log(await getExpenses());
  }}
>
  <Text
    style={{
      color: "white",
      textAlign: "center",
      fontWeight: "bold",
    }}
  >
    Print Database
  </Text>
</TouchableOpacity>
      </ScrollView>

      <CategoryModal
        visible={catModalOpen}
        selected={category}
        onSelect={setCategory}
        onClose={() => setCatModalOpen(false)}
      />
    </KeyboardAvoidingView>
    
  );
  
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: T.bg, paddingHorizontal: 20 },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 56,
    marginBottom: 28,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: T.surface,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: T.border,
  },
  backArrow: { color: T.textSecondary, fontSize: 18 },
  headerCenter: { flex: 1, alignItems: "center" },
  headerTitle: { color: T.textPrimary, fontSize: 17, fontWeight: "700" },
  saveHeaderBtn: {
    backgroundColor: T.accentSoft,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: T.borderFocus,
  },
  saveHeaderText: { color: T.accent, fontSize: 13, fontWeight: "700" },

  // Amount
  amountCard: {
    backgroundColor: T.surface,
    borderRadius: 24,
    padding: 22,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: T.border,
  },
  amountLabel: {
    color: T.textMuted,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 14,
  },
  amountRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  currencySymbol: { color: T.accent, fontSize: 32, fontWeight: "800" },
  amountInput: {
    flex: 1,
    color: T.textPrimary,
    fontSize: 44,
    fontWeight: "800",
    letterSpacing: -1.5,
    padding: 0,
  },
  amountWords: {
    color: T.textMuted,
    fontSize: 12,
    marginTop: 6,
    fontWeight: "500",
  },
  divider: {
    height: 1,
    backgroundColor: T.border,
    marginVertical: 16,
  },
  quickRow: { flexDirection: "row", gap: 8 },
  quickChip: {
    flex: 1,
    backgroundColor: T.card,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: T.border,
  },
  quickChipActive: {
    backgroundColor: T.accentSoft,
    borderColor: T.borderFocus,
  },
  quickText: { color: T.textSecondary, fontSize: 13, fontWeight: "600" },
  quickTextActive: { color: T.accent },

  // Field label
  fieldLabel: {
    color: T.textMuted,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    marginBottom: 10,
    marginTop: 6,
  },

  // Dropdown
  dropdown: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: T.surface,
    borderRadius: 18,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1.5,
    borderColor: T.border,
    gap: 12,
  },
  dropdownIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  dropdownText: { color: T.textPrimary, fontSize: 15, fontWeight: "600" },
  dropdownSub: { color: T.textMuted, fontSize: 11, marginTop: 2 },

  // Date
  dateRow: { flexDirection: "row", gap: 10, marginBottom: 24 },
  datePill: {
    flex: 1,
    backgroundColor: T.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1.5,
    borderColor: T.border,
  },
  datePillActive: { borderColor: T.borderFocus },
  datePillLabel: {
    color: T.textMuted,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  datePillVal: { color: T.textPrimary, fontSize: 13, fontWeight: "700" },

  // Payment
  payRow: { flexDirection: "row", gap: 10, marginBottom: 24 },
  payChip: {
    flex: 1,
    backgroundColor: T.surface,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: T.border,
    gap: 6,
  },
  payChipActive: {
    backgroundColor: T.accentSoft,
    borderColor: T.borderFocus,
  },
  payEmoji: { fontSize: 20 },
  payLabel: { color: T.textSecondary, fontSize: 12, fontWeight: "700" },
  payLabelActive: { color: T.accent },

  // Note
  noteInput: {
    backgroundColor: T.surface,
    borderRadius: 18,
    padding: 16,
    color: T.textPrimary,
    fontSize: 15,
    fontWeight: "500",
    minHeight: 90,
    borderWidth: 1.5,
    borderColor: T.border,
    marginBottom: 28,
  },
  noteInputFocused: { borderColor: T.borderFocus },

  // CTA
  cta: {
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: "#5B8EF0",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 6,
  },
  ctaGrad: {
    paddingVertical: 18,
    alignItems: "center",
  },
  ctaText: { color: "#fff", fontSize: 16, fontWeight: "800", letterSpacing: 0.2 },

  // Modal
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "#0D1525",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 22,
    paddingBottom: 40,
    maxHeight: "78%",
    borderTopWidth: 1,
    borderColor: T.border,
  },
  sheetHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: T.textMuted,
    alignSelf: "center",
    marginBottom: 20,
    opacity: 0.5,
  },
  sheetTitle: {
    color: T.textPrimary,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 16,
    letterSpacing: -0.3,
  },
  catRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 14,
    paddingHorizontal: 6,
    borderRadius: 14,
    marginBottom: 2,
  },
  catRowActive: { backgroundColor: "rgba(255,255,255,0.04)" },
  catEmoji: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  catName: { color: T.textPrimary, fontSize: 15, fontWeight: "600" },
  catSub: { color: T.textMuted, fontSize: 12, marginTop: 2 },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
});
