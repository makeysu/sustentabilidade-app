import React from "react";
import { ScrollView } from "react-native";
import styles from "../styles";

export default function ScreenContent({ children }) {
  return (
    <ScrollView
      style={styles.contentContainer}
      contentContainerStyle={styles.contentPadding}
    >
      {children}
    </ScrollView>
  );
}