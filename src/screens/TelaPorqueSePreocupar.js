import React from "react";
import { Text } from "react-native";
import ScreenContent from "../components/ScreenContent";
import styles from "../styles";

export default function TelaPorqueSePreocupar() {
  return (
    <ScreenContent>
      <Text style={styles.title}>2. Por Que se Preocupar com o Descarte?</Text>

      <Text style={styles.paragraph}>
        O descarte inadequado gera impactos sérios na saúde pública e no meio
        ambiente, enquanto o descarte correto gera benefícios sociais,
        ambientais e econômicos.
      </Text>

      <Text style={styles.subtitle}>Impactos do Descarte Inadequado</Text>

      <Text style={styles.bulletText}>
        • <Text style={styles.bold}>Saúde Pública:</Text> lixo acumulado atrai
        vetores, provoca doenças e libera gases tóxicos.
      </Text>

      <Text style={styles.bulletText}>
        • <Text style={styles.bold}>Contaminação Ambiental:</Text> polui solo,
        água e ar.
      </Text>

      <Text style={styles.bulletText}>
        • <Text style={styles.bold}>Problemas Urbanos:</Text> entope bueiros e
        gera enchentes.
      </Text>

      <Text style={styles.bulletText}>
        • <Text style={styles.bold}>Impacto na Fauna e Flora:</Text> animais
        ingerem lixo, ecossistemas são destruídos.
      </Text>

      <Text style={styles.subtitle}>Benefícios do Descarte Correto</Text>

      <Text style={styles.bulletText}>
        • <Text style={styles.bold}>Proteção Ambiental:</Text> reduz
        contaminação e uso de aterros.
      </Text>

      <Text style={styles.bulletText}>
        • <Text style={styles.bold}>Economia Circular:</Text> diminui extração
        de matéria-prima.
      </Text>

      <Text style={styles.bulletText}>
        • <Text style={styles.bold}>Geração de renda:</Text> fortalece
        cooperativas.
      </Text>

      <Text style={styles.bulletText}>
        • <Text style={styles.bold}>Melhora da qualidade de vida:</Text> cidades
        mais limpas.
      </Text>

      <Text
        style={[
          styles.paragraph,
          { marginTop: 20, fontStyle: "italic", fontWeight: "bold" },
        ]}
      >
        Cada pequena ação faz diferença para o futuro do planeta.
      </Text>
    </ScreenContent>
  );
}