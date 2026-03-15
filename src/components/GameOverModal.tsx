import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { GameState } from '../types';
import { leagueNames } from '../data/teams';

interface GameOverModalProps {
  gameState: GameState;
  onPlayAgain: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  gameState,
  onPlayAgain,
}) => {
  if (gameState.status === 'playing') return null;

  const isWon = gameState.status === 'won';
  const team = gameState.targetTeam;

  return (
    <Modal transparent animationType="fade" visible>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.emoji}>{isWon ? '⚽🏆' : '😞'}</Text>
          <Text style={styles.title}>
            {isWon ? '!כל הכבוד' : '!לא הצלחת הפעם'}
          </Text>
          <Text style={styles.subtitle}>
            {isWon
              ? `מצאת את הקבוצה ב-${gameState.currentGuess} ניחושים!`
              : 'הקבוצה הייתה:'}
          </Text>

          <View style={styles.teamReveal}>
            <View style={styles.teamColors}>
              <View
                style={[styles.colorBlock, { backgroundColor: team.primaryColor }]}
              />
              <View
                style={[styles.colorBlock, { backgroundColor: team.secondaryColor }]}
              />
            </View>
            <Text style={styles.teamNameHe}>{team.nameHe}</Text>
            <Text style={styles.teamNameEn}>{team.nameEn}</Text>
            <Text style={styles.leagueText}>
              {leagueNames[team.league].he}
            </Text>
          </View>

          <TouchableOpacity style={styles.playAgainButton} onPress={onPlayAgain}>
            <Text style={styles.playAgainText}>שחק שוב 🔄</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modal: {
    backgroundColor: '#1A1A2E',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    width: '100%',
    maxWidth: 340,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  emoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  title: {
    color: '#FFD700',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    color: '#CCC',
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  teamReveal: {
    alignItems: 'center',
    marginBottom: 24,
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 16,
    borderRadius: 12,
    width: '100%',
  },
  teamColors: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 8,
  },
  colorBlock: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  teamNameHe: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },
  teamNameEn: {
    color: '#999',
    fontSize: 14,
    marginBottom: 4,
  },
  leagueText: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: '600',
  },
  playAgainButton: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
  },
  playAgainText: {
    color: '#1A1A2E',
    fontSize: 18,
    fontWeight: '800',
  },
});
