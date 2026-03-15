export interface TeamCrestGrid {
  // 6x6 grid where each cell is a color hex string
  // Represents a simplified version of the team's crest
  cells: string[][];
  rows: number;
  cols: number;
}

export interface Team {
  id: string;
  nameHe: string;
  nameEn: string;
  league: League;
  primaryColor: string;
  secondaryColor: string;
  crestGrid: TeamCrestGrid;
}

export type League =
  | 'ligat_haal'      // Premier League
  | 'liga_leumit'     // National League
  | 'liga_alef_north' // League A North
  | 'liga_alef_south' // League A South
  | 'liga_bet';       // League B

export interface GuessResult {
  teamId: string;
  revealedCells: boolean[][]; // Which cells to reveal (color matched)
  matchingColors: string[];   // Colors from guess that appear in target
  missingColors: string[];    // Colors in target not in guess
  isCorrect: boolean;
}

export interface GameState {
  targetTeam: Team;
  guesses: GuessResult[];
  revealedGrid: boolean[][]; // Cumulative revealed cells
  status: 'playing' | 'won' | 'lost';
  currentGuess: number;
  maxGuesses: number;
}
