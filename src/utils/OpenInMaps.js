import { Linking } from "react-native";

export const openInMaps = (address) => {
  const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    address
  )}&travelmode=driving`;

  Linking.openURL(url);
};