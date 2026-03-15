import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useGame } from './src/hooks/useGame';
import { CrestGrid } from './src/components/CrestGrid';
import { GuessInput } from './src/components/GuessInput';
import { GuessHistory } from './src/components/GuessHistory';
import { GameOverModal } from './src/components/GameOverModal';

export default function App() {
  const { gameState, makeGuess, resetGame, guessedTeamIds } = useGame();
  const { targetTeam, revealedGrid, guesses, status, currentGuess, maxGuesses } =
    gameState;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.logo}>⚽ קרסטל</Text>
            <Text style={styles.subtitle}>נחש את הסמל של הקבוצה</Text>
          </View>

          {/* Guess Counter */}
          <View style={styles.counterRow}>
            {Array.from({ length: maxGuesses }).map((_, i) => (
              <View
                key={i}
                style={[
                  styles.counterDot,
                  i < currentGuess && styles.counterDotUsed,
                  i === currentGuess && status === 'playing' && styles.counterDotActive,
                ]}
              />
            ))}
            <Text style={styles.counterText}>
              {currentGuess}/{maxGuesses}
            </Text>
          </View>

          {/* Crest Grid */}
          <View style={styles.crestContainer}>
            <CrestGrid
              grid={targetTeam.crestGrid.cells}
              revealedGrid={revealedGrid}
              cellSize={46}
            />
          </View>

          {/* Input */}
          <View style={styles.inputContainer}>
            <GuessInput
              onGuess={makeGuess}
              guessedTeamIds={guessedTeamIds}
              disabled={status !== 'playing'}
            />
          </View>

          {/* Guess History */}
          <View style={styles.historyContainer}>
            <GuessHistory guesses={guesses} />
          </View>

          {/* League hint */}
          {status === 'playing' && currentGuess >= 3 && (
            <View style={styles.hintContainer}>
              <Text style={styles.hintLabel}>רמז: הקבוצה משחקת ב</Text>
              <Text style={styles.hintText}>
                {targetTeam.league === 'ligat_haal'
                  ? 'ליגת העל'
                  : targetTeam.league === 'liga_leumit'
                  ? 'ליגה לאומית'
                  : targetTeam.league === 'liga_alef_north'
                  ? "ליגה א' צפון"
                  : targetTeam.league === 'liga_alef_south'
                  ? "ליגה א' דרום"
                  : "ליגה ב'"}
              </Text>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Game Over Modal */}
      <GameOverModal gameState={gameState} onPlayAgain={resetGame} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0F0F1A',
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 12,
  },
  logo: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFD700',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  counterDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#2A2A3E',
    borderWidth: 1,
    borderColor: '#444',
  },
  counterDotUsed: {
    backgroundColor: '#F87171',
    borderColor: '#F87171',
  },
  counterDotActive: {
    backgroundColor: '#FFD700',
    borderColor: '#FFD700',
  },
  counterText: {
    color: '#888',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  crestContainer: {
    marginBottom: 20,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 16,
    zIndex: 10,
  },
  historyContainer: {
    width: '100%',
    zIndex: 1,
  },
  hintContainer: {
    marginTop: 16,
    backgroundColor: 'rgba(255,215,0,0.1)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.3)',
    flexDirection: 'row',
    gap: 6,
  },
  hintLabel: {
    color: '#FFD700',
    fontSize: 13,
    fontWeight: '600',
  },
  hintText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
