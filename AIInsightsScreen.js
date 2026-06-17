import React, { useState, useEffect } from "react";
import { getExpenses } from "./storage";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { getAIInsights } from "./geminiservices";

const COLORS = {
  bg: "#080C14",
  card: "#141E2D",
  accent: "#5B8EF0",
  text: "#F0F4FF",
  sub: "#9AA7BD",
  border: "rgba(255,255,255,0.08)",
};

export default function AIInsightsScreen() {
  const [loading, setLoading] = useState(false);
  const [expenses, setExpenses] = useState([]);
  const [insight, setInsight] = useState(null);

  useEffect(() => {
  loadExpenses();
}, []);

const loadExpenses = async () => {
  const data = await getExpenses();
  setExpenses(data);
};
  const generateInsights = async () => {
    setLoading(true);

    const result = await getAIInsights();

    setInsight(result);

    setLoading(false);
  };

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.title}>🤖 AI Financial Advisor</Text>

      <Text style={styles.subtitle}>
        Analyze your spending using Google's Gemini AI.
      </Text>

      <LinearGradient
        colors={["#1A2D55", "#0F1A38"]}
        style={styles.card}
      >
        <Text style={styles.cardTitle}>
          AI Expense Analysis
        </Text>

        <Text style={styles.cardText}>
          Press the button below to generate smart financial insights based on
          your expenses.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={generateInsights}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "Generating..." : "✨ Generate Insights"}
          </Text>
        </TouchableOpacity>

        {loading && (
          <ActivityIndicator
            size="large"
            color="white"
            style={{ marginTop: 25 }}
          />
        )}
      </LinearGradient>

        {insight && (

<View>

<View style={styles.aiCard}>
<Text style={styles.aiTitle}>📊 Spending Summary</Text>
<Text style={styles.aiText}>
{insight.summary}
</Text>
</View>

<View style={styles.aiCard}>
<Text style={styles.aiTitle}>💰 Biggest Expense</Text>
<Text style={styles.aiText}>
{insight.biggestExpense}
</Text>
</View>

<View style={styles.aiCard}>
<Text style={styles.aiTitle}>❤️ Budget Health</Text>

<Text style={styles.score}>
{insight.score}/100
</Text>

</View>

<View style={styles.aiCard}>

<Text style={styles.aiTitle}>
💡 Smart Tips
</Text>

{(insight.tips || []).map((tip,index)=>(

<Text
key={index}
style={styles.tip}
>

✅ {tip}

</Text>

))}

</View>

</View>

)}
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    padding: 20,
  },

  title: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 60,
  },

  subtitle: {
    color: COLORS.sub,
    marginTop: 10,
    marginBottom: 30,
    lineHeight: 22,
  },

  card: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 25,
  },

  cardTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },

  cardText: {
    color: COLORS.sub,
    lineHeight: 22,
    marginBottom: 25,
  },

  button: {
    backgroundColor: COLORS.accent,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  resultCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 40,
  },

  resultTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },

  resultText: {
    color: COLORS.sub,
    lineHeight: 24,
    fontSize: 15,
  },
  aiCard:{
backgroundColor:"#141E2D",
padding:20,
borderRadius:20,
marginBottom:18,
borderWidth:1,
borderColor:"rgba(255,255,255,.08)"
},

aiTitle:{
fontSize:18,
fontWeight:"bold",
color:"white",
marginBottom:12
},

aiText:{
fontSize:15,
color:"#A7B4CB",
lineHeight:24
},

score:{
fontSize:38,
fontWeight:"bold",
color:"#5B8EF0"
},

tip:{
fontSize:15,
color:"#A7B4CB",
marginBottom:10,
lineHeight:22
},
});