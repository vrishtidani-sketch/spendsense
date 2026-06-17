import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "expenses";

export const getExpenses = async () => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : [];
  } catch (e) {
    return [];
  }
};

export const addExpense = async (expense) => {
  try {
    const expenses = await getExpenses();
    expenses.push(expense);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (e) {
    console.log(e);
  }
};

export const deleteExpense = async (index) => {
  const expenses = await getExpenses();
  expenses.splice(index, 1);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
};

export const clearExpenses = async () => {
  await AsyncStorage.removeItem(STORAGE_KEY);
};