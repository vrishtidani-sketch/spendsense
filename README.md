# 💸 SpendSense

An AI-powered expense tracking application built using **React Native (Expo)**. SpendSense helps users record daily expenses, monitor spending habits through interactive analytics, and receive personalized financial insights using **Google Gemini AI**.

This project was developed as part of the **Android App Development Club Recruitment Task**.

---

## 🚀 Features

* 📌 Add and manage daily expenses
* 💾 Local data storage using AsyncStorage
* 📊 Live dashboard with budget tracking
* 📈 Category-wise spending analytics
* 🤖 AI-generated financial insights using Gemini API
* 🎨 Modern and responsive UI

---

## 🛠️ Tech Stack

* React Native
* Expo
* JavaScript
* AsyncStorage
* Google Gemini API
* Expo Linear Gradient

---

## 📱 Application Screens

* Dashboard
* Add Expense
* Analytics
* AI Insights

---

## ✨ How It Works

1. Users add their daily expenses.
2. Expenses are stored locally using AsyncStorage.
3. Dashboard and Analytics update automatically based on stored data.
4. Gemini AI analyzes the recorded expenses and generates personalized financial insights and saving tips.

---

# 📸 Project Screenshots

> **Google Drive Folder:**
> 🔗 https://drive.google.com/drive/folders/1EsGVtxOjHqL6rx6nggPSIGTj_7wrgPNH?usp=sharing

Example:

* Dashboard
* Add Expense
* Analytics
* AI Insights

---

# 🎥 Demo Video

A short walkthrough of the application is available here:

🔗 https://drive.google.com/file/d/1eX2tDquPxBHfjn4Qe7uWY9MdLIhwxjz3/view?usp=sharing

---

## 📂 Project Structure

```text
SpendSense
│
├── App.js
├── package.json
├── storage.js
├── geminiservices.js
├── README.md
├── DashboardScreen.js
├── AddExpenseScreen.js
├── AnalyticsScreen.js
│── AIInsightsScreen.js
│
└── assets/
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone <repository-url>
```

Navigate into the project

```bash
cd SpendSense
```

Install dependencies

```bash
npm install
```

Start Expo

```bash
npx expo start
```

---

## 🔑 Gemini API Setup

Generate a free API key from **Google AI Studio**.

Replace the placeholder inside **geminiservices.js**

```javascript
const GEMINI_API_KEY = "AQ.Ab8RN6JpwvlOHFZGD3n1JvgqQymnYnK46w9OYz5nvv_lrXB0dA";
```

---

## 📌 Future Improvements

* Firebase Authentication
* Firestore Cloud Database
* Monthly Budget Goals
* Export Reports (PDF/CSV)
* Push Notifications
* Multi-device Synchronization

---

## 👨‍💻 Developer

**Vrishti Dani**

B.Tech Artificial Intelligence & Machine Learning
VIT Chennai

---

## 📝 Note

For the scope of this recruitment task, expense data is stored locally using **AsyncStorage**. The project architecture has been designed so that migrating to Firebase or any cloud database in the future would require minimal changes.
