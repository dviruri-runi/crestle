import React from 'react';
import { View, StyleSheet } from 'react-native';

interface CrestGridProps {
  grid: string[][];
  revealedGrid: boolean[][];
  cellSize?: number;
}

export const CrestGrid: React.FC<CrestGridProps> = ({
  grid,
  revealedGrid,
  cellSize = 48,
}) => {
  return (
    <View style={styles.container}>
      <View style={[styles.gridBorder, { borderRadius: 12 }]}>
        {grid.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((color, colIndex) => {
              const isRevealed = revealedGrid[rowIndex]?.[colIndex] ?? false;
              return (
                <View
                  key={colIndex}
                  style={[
                    styles.cell,
                    {
                      width: cellSize,
                      height: cellSize,
                      backgroundColor: isRevealed ? color : '#2C2C3E',
                    },
                  ]}
                >
                  {!isRevealed && (
                    <View style={styles.questionMark}>
                      <View style={[styles.hiddenDot, { backgroundColor: '#3D3D52' }]} />
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridBorder: {
    borderWidth: 3,
    borderColor: '#FFD700',
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    borderWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  questionMark: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  hiddenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    opacity: 0.5,
  },
});
