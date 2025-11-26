import React from "react";
import { Text, View } from "react-native";
import ScreenContent from "../components/ScreenContent";
import styles from "../styles";

export default function TelaDescarteCorreto() {
  return (
    <ScreenContent>
      <Text style={styles.title}>1. Como Descartar Corretamente</Text>

      <Text style={styles.subtitle}>Tabela “Olhou, decidiu”</Text>

      <View style={styles.tableCard}>
        <Text style={styles.tableRow}>
          <Text style={styles.bold}>Reciclável (seco):</Text> Garrafa PET,
          latinha, papelão, jornal, vidro inteiro{"\n"}
          <Text style={styles.bulletSub}>
            Lavar rápido, deixar secar e colocar na lixeira de recicláveis.
          </Text>
        </Text>

        <Text style={styles.tableRow}>
          <Text style={styles.bold}>Orgânico:</Text> restos de comida, cascas,
          borra de café, folhas{"\n"}
          Compostagem ou lixeira de orgânicos.
        </Text>

        <Text style={styles.tableRow}>
          <Text style={styles.bold}>Rejeito (comum):</Text> papel higiênico,
          guardanapo sujo, esponja, absorvente, fralda, embalagem engordurada
          {"\n"}
          Lixeira comum.
        </Text>

        <Text style={styles.tableRow}>
          <Text style={styles.bold}>Vidro quebrado:</Text> copo/prato/lâmpada
          comum{"\n"}
          <Text style={styles.bulletSub}>
            Embalar muito bem e escrever “CUIDADO VIDRO QUEBRADO!”.
          </Text>
        </Text>

        <Text style={styles.tableRow}>
          <Text style={styles.bold}>Pilhas e baterias:</Text> AA/AAA, bateria de
          controle{"\n"}
          Levar a mercados/lojas com coletor.
        </Text>

        <Text style={styles.tableRow}>
          <Text style={styles.bold}>Eletrônicos:</Text> celular, carregador, TV
          {"\n"}
          Levar a pontos de coleta/lojas que recolhem.
        </Text>

        <Text style={styles.tableRow}>
          <Text style={styles.bold}>Óleo de cozinha:</Text> óleo usado de
          fritura
          {"\n"}
          Guardar em garrafa PET e levar a ponto de coleta.
        </Text>

        <Text style={styles.tableRow}>
          <Text style={styles.bold}>Remédio vencido:</Text> comprimidos,
          xaropes, pomadas{"\n"}
          Levar a farmácias ou postos de saúde.
        </Text>

        <Text style={styles.tableRow}>
          <Text style={styles.bold}>Roupas e tecidos:</Text> roupas, toalhas
          {"\n"}
          Se boas → doar. Se ruins → lixo comum ou reciclagem têxtil.
        </Text>

        <Text style={styles.tableRow}>
          <Text style={styles.bold}>Entulho:</Text> restos de obra, cerâmicas
          {"\n"}
          Caçamba licenciada ou Ecoponto.
        </Text>
      </View>

      <Text style={styles.subtitle}>❌ Coisas que você NUNCA deve fazer</Text>

      <Text style={styles.bulletText}>
        • Jogar óleo de cozinha na pia ou no vaso.
      </Text>
      <Text style={styles.bulletText}>
        • Jogar remédio vencido no lixo comum ou no vaso.
      </Text>
      <Text style={styles.bulletText}>
        • Deixar vidro quebrado solto no saco, sempre embrulhar MUITO bem.
      </Text>
      <Text style={styles.bulletText}>
        • Misturar reciclável com restos de comida, molha tudo e perde a
        reciclagem.
      </Text>

      <Text style={styles.subtitle}>✅ Truque simples para sua casa</Text>

      <Text style={styles.paragraph}>
        Para facilitar a separação e evitar erro:
      </Text>

      <Text style={styles.bulletText}>• Tenha pelo menos 2 lixeiras:</Text>
      <Text style={styles.bulletSub}>
        → 1 para recicláveis limpos{"\n"}→ 1 para orgânicos + rejeitos
      </Text>

      <Text style={styles.bulletText}>• Para melhorar ainda mais:</Text>
      <Text style={styles.bulletSub}>
        → 1 para recicláveis{"\n"}→ 1 para orgânicos{"\n"}→ 1 para rejeitos
      </Text>
    </ScreenContent>
  );
}