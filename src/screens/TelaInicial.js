import React from "react";
import { Text, View } from "react-native";
import ScreenContent from "../components/ScreenContent";
import styles from "../styles";

export default function TelaInicial() {
  return (
    <ScreenContent>
      <Text style={styles.title}>Bem-vindo ao App de Sustentabilidade!</Text>

      <Text style={styles.paragraph}>
        Este aplicativo é o seu guia prático e rápido sobre práticas de
        sustentabilidade com foco em descarte de resíduos, especialmente para a
        comunidade de Aracaju.
      </Text>

      <Text style={styles.subtitle}>O que você encontra aqui:</Text>

      <View style={styles.listItem}>
        <Text style={styles.listText}>
          • <Text style={{ fontWeight: "bold" }}>Instruções detalhadas</Text>{" "}
          para preparar e descartar diferentes tipos de materiais.
        </Text>
      </View>

      <View style={styles.listItem}>
        <Text style={styles.listText}>
          • <Text style={{ fontWeight: "bold" }}>Conscientização</Text> sobre
          impactos ambientais do descarte inadequado.
        </Text>
      </View>

      <View style={styles.listItem}>
        <Text style={styles.listText}>
          • <Text style={{ fontWeight: "bold" }}>Locais de descarte</Text>{" "}
          (Ecopontos e Cooperativas) em Aracaju.
        </Text>
      </View>

      <Text style={[styles.paragraph, { marginTop: 20 }]}>
        Use o menu lateral (ícone ☰) para navegar. Cada atitude consciente ajuda
        a construir uma cidade mais limpa.
      </Text>
    </ScreenContent>
  );
}