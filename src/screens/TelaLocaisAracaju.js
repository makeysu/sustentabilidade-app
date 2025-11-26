import React from "react";
import { Text, View, TouchableOpacity } from "react-native";
import ScreenContent from "../components/ScreenContent";
import styles from "../styles";
import { ecopontosAracaju } from "../database/ecopontosAracaju";
import { openInMaps } from "../utils/OpenInMaps";

export default function TelaLocaisAracaju() {
  return (
    <ScreenContent>
      <Text style={styles.title}>4. Locais de Descarte em Aracaju</Text>

      {ecopontosAracaju.map((local, index) => (
        <View key={index} style={styles.localCard}>
          <Text style={styles.localTitle}>{local.nome}</Text>

          <TouchableOpacity onPress={() => openInMaps(local.endereco)}>
            <Text style={styles.localAddress}>{local.endereco}</Text>
          </TouchableOpacity>

          <Text style={styles.localDetails}>{local.detalhes}</Text>
        </View>
      ))}
    </ScreenContent>
  );
}