import React, { useState, useRef } from "react";
import { SafeAreaView, View, StatusBar, Animated } from "react-native";
import Header from "./src/components/Header";
import DrawerMenu from "./src/components/DrawerMenu";
import styles, { DRAWER_WIDTH } from "./src/styles";
import TelaInicial from "./src/screens/TelaInicial";
import TelaDescarteCorreto from "./src/screens/TelaDescarteCorreto";
import TelaPorqueSePreocupar from "./src/screens/TelaPorqueSePreocupar";
import TelaVideos from "./src/screens/TelaVideos";
import TelaLocaisAracaju from "./src/screens/TelaLocaisAracaju";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("home");

  const drawerAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = () => {
    setIsDrawerOpen(true);
    Animated.timing(drawerAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeDrawer = () => {
    Animated.timing(drawerAnim, {
      toValue: -DRAWER_WIDTH,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setIsDrawerOpen(false));
  };

  const screenMap = {
    home: TelaInicial,
    descarte: TelaDescarteCorreto,
    preocupacao: TelaPorqueSePreocupar,
    videos: TelaVideos,
    locais: TelaLocaisAracaju,
  };

  const CurrentScreen = screenMap[currentScreen];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#4CAF50" />

      <Header title="Guia de Sustentabilidade" onMenuPress={openDrawer} />

      <View style={styles.mainContent}>
        <CurrentScreen />
      </View>

      <DrawerMenu
        isOpen={isDrawerOpen}
        drawerAnim={drawerAnim}
        currentScreen={currentScreen}
        navigateTo={(screen) => {
          setCurrentScreen(screen);
          closeDrawer();
        }}
        closeDrawer={closeDrawer}
      />
    </SafeAreaView>
  );
}