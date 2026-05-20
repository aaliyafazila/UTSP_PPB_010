import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import DashboardScreen from "./screens/DashboardScreen";
import AddReportScreen from "./screens/AddReportScreen";
import ReportListScreen from "./screens/ReportList";
import DetailScreen from "./screens/DetailScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: "#2563eb",
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
          },
        }}
      >
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="Tambah Laporan" component={AddReportScreen} />
        <Stack.Screen name="Daftar Barang" component={ReportListScreen} />
        <Stack.Screen name="Detail Barang" component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
