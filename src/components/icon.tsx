import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "@/context/theme-context";

interface IconProps {
  name: string;
  size?: number;
  color?: string;
}

export const Icon: React.FC<IconProps> = ({ name, size = 24, color }) => {
  const { colors } = useTheme();
  const displayColor = color || colors.textPrimary;

  return (
    <View style={styles.container}>
      <MaterialIcons
        name={name as keyof typeof MaterialIcons.glyphMap}
        size={size}
        color={displayColor}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
});
