import React from "react";
import { Animated, TouchableOpacity, Text, SafeAreaView } from "react-native";
import styles from "../styles";

export default function DrawerMenu({ isOpen, drawerAnim, currentScreen, navigateTo, closeDrawer }) {
  return (
    <>

      <Animated.View
        style={[styles.drawer, { transform: [{ translateX: drawerAnim }] }]}
      >
        <SafeAreaView style={styles.drawerContent}>
          <Text style={styles.menuTitle}>Seções</Text>

          {[
            { name: "Início", key: "home" },
            { name: "1. Como descartar corretamente", key: "descarte" },
            {
              name: "2. Por que se preocupar com o descarte",
              key: "preocupacao",
            },
            { name: "3. Vídeos educativos", key: "videos" },
            { name: "4. Locais de descarte em Aracaju", key: "locais" },
          ].map((item) => (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.menuItem,
                currentScreen === item.key && styles.menuItemActive,
              ]}
              onPress={() => navigateTo(item.key)}
            >
              <Text
                style={[
                  styles.menuItemText,
                  currentScreen === item.key && styles.menuItemTextActive,
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={[styles.menuItem, styles.closeButton]}
            onPress={closeDrawer}
          >
            <Text style={styles.menuItemText}>X Fechar Menu</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </Animated.View>
    </>
  );
}