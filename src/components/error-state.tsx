import { BORDER_RADIUS, SPACING, TYPOGRAPHY } from "@/constants";
import { useTheme } from "@/context/theme-context";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  error: string;
  onRetry?: () => void;
  title?: string;
}

export const ErrorState: React.FC<Props> = ({
  error,
  onRetry,
  title = "Algo deu errado",
}) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.overline, { color: colors.error }]}>Erro</Text>
        <Text style={[styles.title, { color: colors.textPrimary }]}>
          {title}
        </Text>
        <Text style={[styles.message, { color: colors.textSecondary }]}>
          {error}
        </Text>

        {onRetry && (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.primary }]}
            onPress={onRetry}
            activeOpacity={0.85}
          >
            <Text style={[styles.buttonText, { color: colors.white }]}>
              Tentar novamente
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
  },
  content: {
    alignItems: "center",
    maxWidth: 360,
  },
  overline: {
    ...TYPOGRAPHY.overline,
    marginBottom: SPACING.sm,
  },
  title: {
    ...TYPOGRAPHY.h2,
    marginBottom: SPACING.sm,
    textAlign: "center",
  },
  message: {
    ...TYPOGRAPHY.body,
    textAlign: "center",
    marginBottom: SPACING.lg,
  },
  button: {
    paddingHorizontal: SPACING.lg,
    height: 44,
    justifyContent: "center",
    borderRadius: BORDER_RADIUS.medium,
  },
  buttonText: {
    ...TYPOGRAPHY.bodyMedium,
  },
});
