import React from "react";
import { Text, TouchableOpacity } from "react-native";
import ScreenContent from "../components/ScreenContent";
import styles from "../styles";
import { videoLinks } from "../database/videoLinks";
import { Linking } from "react-native";

export default function TelaVideos() {
  return (
    <ScreenContent>
      <Text style={styles.title}>3. Vídeos Educativos</Text>

      {videoLinks.map((video, index) => (
        <TouchableOpacity
          key={index}
          style={styles.videoCard}
          onPress={() => Linking.openURL(video.link)}
        >
          <Text style={styles.videoTitle}>{video.titulo}</Text>
          <Text style={styles.videoSubtitle}>Duração: {video.duracao}</Text>
          <Text style={styles.videoDescription}>
            Busca: {video.palavrasChave}
          </Text>
        </TouchableOpacity>
      ))}
    </ScreenContent>
  );
}