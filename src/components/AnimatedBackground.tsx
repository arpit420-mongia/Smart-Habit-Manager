import { useEffect, useMemo, useRef } from "react";
import {
    Animated,
    Easing,
    StyleSheet,
    useWindowDimensions,
    View,
} from "react-native";

interface AnimatedBackgroundProps {
  isDark?: boolean;
}

interface FloatingBlobProps {
  size: number;
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
  backgroundColor: string;
  translateXDistance: number;
  translateYDistance: number;
  duration: number;
  delay?: number;
}

function FloatingBlob({
  size,
  top,
  bottom,
  left,
  right,
  backgroundColor,
  translateXDistance,
  translateYDistance,
  duration,
  delay = 0,
}: FloatingBlobProps) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(progress, {
          toValue: 1,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(progress, {
          toValue: 0,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [delay, duration, progress]);

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, translateXDistance],
  });

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, translateYDistance],
  });

  const scale = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.08],
  });

  const rotate = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "8deg"],
  });

  return (
    <Animated.View
      style={[
        styles.blob,
        {
          width: size,
          height: size,
          top,
          bottom,
          left,
          right,
          backgroundColor,
          borderRadius: size / 2,
          transform: [
            { translateX },
            { translateY },
            { scale },
            { rotate },
          ],
        },
      ]}
    />
  );
}

export default function AnimatedBackground({
  isDark = false,
}: AnimatedBackgroundProps) {
  const { width, height } = useWindowDimensions();

  const blobSizes = useMemo(
    () => ({
      large: Math.max(width * 0.85, 300),
      medium: Math.max(width * 0.62, 220),
      small: Math.max(width * 0.46, 170),
    }),
    [width]
  );

  const colours = isDark
    ? {
        first: "rgba(139, 92, 246, 0.10)",
        second: "rgba(167, 139, 250, 0.08)",
        third: "rgba(99, 102, 241, 0.07)",
      }
    : {
        first: "rgba(139, 92, 246, 0.08)",
        second: "rgba(196, 181, 253, 0.12)",
        third: "rgba(129, 140, 248, 0.07)",
      };

  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={StyleSheet.absoluteFill}
    >
      <FloatingBlob
        size={blobSizes.large}
        top={-blobSizes.large * 0.35}
        right={-blobSizes.large * 0.4}
        backgroundColor={colours.first}
        translateXDistance={-24}
        translateYDistance={42}
        duration={18000}
      />

      <FloatingBlob
        size={blobSizes.medium}
        top={height * 0.34}
        left={-blobSizes.medium * 0.46}
        backgroundColor={colours.second}
        translateXDistance={38}
        translateYDistance={-30}
        duration={22000}
        delay={900}
      />

      <FloatingBlob
        size={blobSizes.small}
        bottom={-blobSizes.small * 0.16}
        right={-blobSizes.small * 0.18}
        backgroundColor={colours.third}
        translateXDistance={-30}
        translateYDistance={-38}
        duration={20000}
        delay={1400}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  blob: {
    position: "absolute",
  },
});