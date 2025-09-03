import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Inicio" }} />
      <Tabs.Screen name="explore" options={{ title: "Explorar" }} />
      <Tabs.Screen name="gallery" options={{ title: "Galería" }} />
      <Tabs.Screen name="diagnosis" options={{ title: "Diagnóstico" }} />
      <Tabs.Screen name="history" options={{ title: "Historial" }} />
    </Tabs>
  );
}
