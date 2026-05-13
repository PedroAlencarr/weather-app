import { BORDER_RADIUS, SPACING } from "@/constants";
import { useTheme } from "@/context/theme-context";
import React from "react";
import { Animated, StyleSheet, View, type ViewStyle } from "react-native";

interface Props {
  count?: number;
}

const usePulse = () => {
  const opacity = React.useRef(new Animated.Value(0.4)).current;

  React.useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  return opacity;
};

interface SkeletonBlockProps {
  width?: number | `${number}%`;
  height?: number;
  radius?: number;
  style?: ViewStyle;
  pulse: Animated.Value;
}

const SkeletonBlock: React.FC<SkeletonBlockProps> = ({
  width = "100%",
  height = 12,
  radius = BORDER_RADIUS.small,
  style,
  pulse,
}) => {
  const { colors } = useTheme();
  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius: radius,
          backgroundColor: colors.surfaceVariant,
          opacity: pulse,
        },
        style,
      ]}
    />
  );
};

const HeroSkeleton: React.FC<{ pulse: Animated.Value }> = ({ pulse }) => (
  <View style={styles.hero}>
    <SkeletonBlock pulse={pulse} width={120} height={11} />
    <View style={styles.heroRow}>
      <SkeletonBlock
        pulse={pulse}
        width={160}
        height={72}
        radius={BORDER_RADIUS.medium}
      />
      <View style={styles.heroMeta}>
        <SkeletonBlock pulse={pulse} width={140} height={18} />
        <SkeletonBlock
          pulse={pulse}
          width={100}
          height={12}
          style={{ marginTop: SPACING.xs }}
        />
      </View>
    </View>
    <SkeletonBlock
      pulse={pulse}
      width={140}
      height={11}
      style={{ marginTop: SPACING.md }}
    />
  </View>
);

const CardSkeleton: React.FC<{ pulse: Animated.Value }> = ({ pulse }) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={styles.cardTop}>
        <View style={{ flex: 1 }}>
          <SkeletonBlock pulse={pulse} width={80} height={18} />
          <SkeletonBlock
            pulse={pulse}
            width={56}
            height={11}
            style={{ marginTop: SPACING.xs }}
          />
        </View>
        <SkeletonBlock
          pulse={pulse}
          width={56}
          height={56}
          radius={BORDER_RADIUS.medium}
        />
      </View>

      <SkeletonBlock
        pulse={pulse}
        width={120}
        height={14}
        style={{ marginTop: SPACING.sm }}
      />

      <View style={styles.cardTempRow}>
        <SkeletonBlock pulse={pulse} width={90} height={36} />
        <SkeletonBlock pulse={pulse} width={70} height={12} />
      </View>

      <View style={[styles.cardFooter, { borderTopColor: colors.border }]}>
        <View style={{ flex: 1 }}>
          <SkeletonBlock pulse={pulse} width={48} height={10} />
          <SkeletonBlock
            pulse={pulse}
            width={42}
            height={14}
            style={{ marginTop: SPACING.xs }}
          />
        </View>
        <View style={{ flex: 1 }}>
          <SkeletonBlock pulse={pulse} width={48} height={10} />
          <SkeletonBlock
            pulse={pulse}
            width={42}
            height={14}
            style={{ marginTop: SPACING.xs }}
          />
        </View>
      </View>
    </View>
  );
};

export const LoadingState: React.FC<Props> = ({ count = 3 }) => {
  const pulse = usePulse();

  return (
    <View style={styles.container}>
      <HeroSkeleton pulse={pulse} />

      <SkeletonBlock
        pulse={pulse}
        width={100}
        height={11}
        style={{
          marginHorizontal: SPACING.md,
          marginTop: SPACING.lg,
          marginBottom: SPACING.md,
        }}
      />

      {Array.from({ length: count }).map((_, index) => (
        <CardSkeleton key={index} pulse={pulse} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  hero: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  heroRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: SPACING.sm,
    gap: SPACING.lg,
  },
  heroMeta: {
    flex: 1,
    gap: SPACING.xs,
  },
  card: {
    borderRadius: BORDER_RADIUS.large,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    padding: SPACING.lg,
    borderWidth: 1,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardTempRow: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginTop: SPACING.md,
  },
  cardFooter: {
    flexDirection: "row",
    marginTop: SPACING.lg,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
  },
});
