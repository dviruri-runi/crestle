import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ColorHintsProps {
  matchingColors: string[];
  missingColors: string[];
}

export const ColorHints: React.FC<ColorHintsProps> = ({
  matchingColors,
  missingColors,
}) => {
  return (
    <View style={styles.container}>
      {matchingColors.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.label}>✓ צבעים תואמים</Text>
          <View style={styles.colorRow}>
            {matchingColors.map((color, i) => (
              <View
                key={i}
                style={[styles.colorDot, { backgroundColor: color }]}
              />
            ))}
          </View>
        </View>
      )}
      {missingColors.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.labelMissing}>✗ צבעים חסרים</Text>
          <View style={styles.colorRow}>
            {missingColors.map((color, i) => (
              <View
                key={i}
                style={[styles.colorDot, styles.missingDot, { backgroundColor: color }]}
              />
            ))}
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    paddingVertical: 8,
  },
  section: {
    alignItems: 'center',
  },
  label: {
    color: '#4ADE80',
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 4,
  },
  labelMissing: {
    color: '#F87171',
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 4,
  },
  colorRow: {
    flexDirection: 'row',
    gap: 4,
  },
  colorDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#4ADE80',
  },
  missingDot: {
    borderColor: '#F87171',
    opacity: 0.7,
  },
});
