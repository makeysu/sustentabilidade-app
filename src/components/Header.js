import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import styles from "../styles";

export default function Header({ onMenuPress, title }) {
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={onMenuPress} style={styles.menuIcon}>
        <Text style={styles.menuIconText}>☰</Text>
      </TouchableOpacity>

      <Text style={styles.headerTitle}>{title}</Text>
    </View>
  );
}