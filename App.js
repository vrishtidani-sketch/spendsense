import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text, View, Platform } from "react-native";

import LoginScreen from "./LoginScreen";
import DashboardScreen from "./DashboardScreen";
import AddExpenseScreen from "./AddExpenseScreen";
import AnalyticsScreen from "./AnalyticsScreen";
import AIInsightsScreen from "./AIInsightsScreen";

const Tab = createBottomTabNavigator();

const T = {
  bg: "#080C14",
  surface: "#0F1824",
  accent: "#5B8EF0",
  mint: "#34D399",
  textMuted: "#4A5D78",
  border: "rgba(255,255,255,0.06)",
};

const TAB_ICONS = {
  Dashboard: { active: "🏠", inactive: "⌂" },
  "Add Expense": { active: "➕", inactive: "⊕" },
  Analytics: { active: "📊", inactive: "◫" },
  "AI Insights": { active: "✨", inactive: "✦" },
};

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  if (!loggedIn) {
    return <LoginScreen setLoggedIn={setLoggedIn} />;
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: T.surface,
            borderTopColor: T.border,
            borderTopWidth: 1,
            height: Platform.OS === "ios" ? 84 : 66,
            paddingBottom: Platform.OS === "ios" ? 24 : 8,
            paddingTop: 10,
          },
          tabBarActiveTintColor: T.accent,
          tabBarInactiveTintColor: T.textMuted,
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: "700",
            letterSpacing: 0.2,
            marginTop: 2,
          },
          tabBarIcon: ({ focused, color }) => {
            const icons = TAB_ICONS[route.name];
            if (route.name === "Add Expense") {
              return (
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 13,
                    backgroundColor: focused ? T.accent : "rgba(91,142,240,0.15)",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: -8,
                    borderWidth: focused ? 0 : 1,
                    borderColor: "rgba(91,142,240,0.3)",
                  }}
                >
                  <Text style={{ color: focused ? "#fff" : T.accent, fontSize: 22, fontWeight: "300" }}>
                    +
                  </Text>
                </View>
              );
            }
            return (
              <Text style={{ color, fontSize: 18 }}>
                {focused ? icons.active : icons.inactive}
              </Text>
            );
          },
        })}
      >
        <Tab.Screen name="Dashboard" component={DashboardScreen} />
        <Tab.Screen name="Add Expense" component={AddExpenseScreen} />
        <Tab.Screen name="Analytics" component={AnalyticsScreen} />
        <Tab.Screen name="AI Insights" component={AIInsightsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
