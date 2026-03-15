import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GuessResult } from '../types';
import { getTeamById } from '../data/teams';
import { ColorHints } from './ColorHints';
import { countRevealed } from '../utils/colorUtils';

interface GuessHistoryProps {
  guesses: GuessResult[];
}

export const GuessHistory: React.FC<GuessHistoryProps> = ({ guesses }) => {
  if (guesses.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ניחושים</Text>
      {guesses.map((guess, index) => {
        const team = getTeamById(guess.teamId);
        if (!team) return null;

        const totalCells =
          guess.revealedCells.length * guess.revealedCells[0].length;
        const revealedCount = countRevealed(guess.revealedCells);
        const matchPercent = Math.round((revealedCount / totalCells) * 100);

        return (
          <View
            key={guess.teamId}
            style={[
              styles.guessItem,
              guess.isCorrect && styles.correctGuess,
            ]}
          >
            <View style={styles.guessHeader}>
              <Text style={styles.guessNumber}>#{index + 1}</Text>
              <View style={styles.teamBadge}>
                <View
                  style={[
                    styles.dot,
                    { backgroundColor: team.primaryColor },
                  ]}
                />
                <View
                  style={[
                    styles.dot,
                    { backgroundColor: team.secondaryColor },
                  ]}
                />
              </View>
              <View style={styles.nameContainer}>
                <Text style={styles.teamName}>{team.nameHe}</Text>
                <Text style={styles.teamNameEn}>{team.nameEn}</Text>
              </View>
              <View style={styles.matchBadge}>
                <Text
                  style={[
                    styles.matchPercent,
                    guess.isCorrect && styles.correctText,
                  ]}
                >
                  {guess.isCorrect ? '✓' : `${matchPercent}%`}
                </Text>
              </View>
            </View>
            {!guess.isCorrect && (
              <ColorHints
                matchingColors={guess.matchingColors}
                missingColors={guess.missingColors}
              />
            )}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 8,
  },
  title: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 4,
  },
  guessItem: {
    backgroundColor: '#1E1E2E',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#2A2A3E',
  },
  correctGuess: {
    borderColor: '#4ADE80',
    backgroundColor: 'rgba(74,222,128,0.1)',
  },
  guessHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  guessNumber: {
    color: '#666',
    fontSize: 12,
    fontWeight: '700',
    width: 24,
  },
  teamBadge: {
    flexDirection: 'row',
    gap: 2,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  nameContainer: {
    flex: 1,
  },
  teamName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'right',
  },
  teamNameEn: {
    color: '#888',
    fontSize: 11,
    textAlign: 'right',
  },
  matchBadge: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  matchPercent: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: '700',
  },
  correctText: {
    color: '#4ADE80',
    fontSize: 18,
  },
});
