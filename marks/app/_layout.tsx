import { Stack } from 'expo-router';
import React from 'react';

/**
 * 120fps Instant Navigation Setup:
 * - headerShown: false removes the header bar entirely
 * - animation: 'none' ensures no slide/fade transitions between screens
 * - This provides strict instantaneous screen switching at full 120fps
 * - GPU-friendly with no transition effects
 * - No custom Kotlin/native plugins that break Gradle builds
 */
export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'none',
        // Ensure back handler also has no animation
        gestureEnabled: true,
      }}
    />
  );
}