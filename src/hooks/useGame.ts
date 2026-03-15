import { useState, useCallback, useMemo } from 'react';
import { GameState, GuessResult, Team } from '../types';
import { getRandomTeam, getTeamById } from '../data/teams';
import {
  computeRevealedCells,
  mergeRevealedGrids,
  findMatchingColors,
} from '../utils/colorUtils';

const MAX_GUESSES = 5;

function createEmptyGrid(rows: number, cols: number): boolean[][] {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => false)
  );
}

export function useGame() {
  const [gameState, setGameState] = useState<GameState>(() => {
    const target = getRandomTeam();
    return {
      targetTeam: target,
      guesses: [],
      revealedGrid: createEmptyGrid(
        target.crestGrid.rows,
        target.crestGrid.cols
      ),
      status: 'playing',
      currentGuess: 0,
      maxGuesses: MAX_GUESSES,
    };
  });

  const makeGuess = useCallback(
    (teamId: string) => {
      if (gameState.status !== 'playing') return;

      const guessedTeam = getTeamById(teamId);
      if (!guessedTeam) return;

      // Check if already guessed
      if (gameState.guesses.some((g) => g.teamId === teamId)) return;

      const isCorrect = teamId === gameState.targetTeam.id;
      const targetGrid = gameState.targetTeam.crestGrid.cells;
      const guessGrid = guessedTeam.crestGrid.cells;

      const revealedCells = computeRevealedCells(guessGrid, targetGrid);
      const { matching, missing } = findMatchingColors(guessGrid, targetGrid);

      const guessResult: GuessResult = {
        teamId,
        revealedCells,
        matchingColors: matching,
        missingColors: missing,
        isCorrect,
      };

      const newRevealedGrid = isCorrect
        ? targetGrid.map((row) => row.map(() => true))
        : mergeRevealedGrids(gameState.revealedGrid, revealedCells);

      const newGuessCount = gameState.currentGuess + 1;
      const newStatus = isCorrect
        ? 'won'
        : newGuessCount >= MAX_GUESSES
        ? 'lost'
        : 'playing';

      setGameState((prev) => ({
        ...prev,
        guesses: [...prev.guesses, guessResult],
        revealedGrid: newRevealedGrid,
        status: newStatus,
        currentGuess: newGuessCount,
      }));
    },
    [gameState]
  );

  const resetGame = useCallback(() => {
    const target = getRandomTeam();
    setGameState({
      targetTeam: target,
      guesses: [],
      revealedGrid: createEmptyGrid(
        target.crestGrid.rows,
        target.crestGrid.cols
      ),
      status: 'playing',
      currentGuess: 0,
      maxGuesses: MAX_GUESSES,
    });
  }, []);

  const guessedTeamIds = useMemo(
    () => new Set(gameState.guesses.map((g) => g.teamId)),
    [gameState.guesses]
  );

  return {
    gameState,
    makeGuess,
    resetGame,
    guessedTeamIds,
  };
}
