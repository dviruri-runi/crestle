import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Keyboard,
} from 'react-native';
import { Team } from '../types';
import { searchTeams } from '../data/teams';
import { leagueNames } from '../data/teams';

interface GuessInputProps {
  onGuess: (teamId: string) => void;
  guessedTeamIds: Set<string>;
  disabled: boolean;
}

export const GuessInput: React.FC<GuessInputProps> = ({
  onGuess,
  guessedTeamIds,
  disabled,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Team[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = useCallback(
    (text: string) => {
      setQuery(text);
      if (text.trim().length > 0) {
        const found = searchTeams(text).filter(
          (t) => !guessedTeamIds.has(t.id)
        );
        setResults(found);
        setShowResults(true);
      } else {
        setResults([]);
        setShowResults(false);
      }
    },
    [guessedTeamIds]
  );

  const handleSelect = useCallback(
    (team: Team) => {
      onGuess(team.id);
      setQuery('');
      setResults([]);
      setShowResults(false);
      Keyboard.dismiss();
    },
    [onGuess]
  );

  if (disabled) {
    return null;
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={query}
        onChangeText={handleSearch}
        placeholder="חפש קבוצה... / Search team..."
        placeholderTextColor="#666"
        autoCorrect={false}
        autoCapitalize="none"
      />
      {showResults && results.length > 0 && (
        <View style={styles.dropdown}>
          <FlatList
            data={results}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
            style={styles.list}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.resultItem}
                onPress={() => handleSelect(item)}
              >
                <View style={styles.teamColorBadge}>
                  <View
                    style={[
                      styles.colorStripe,
                      { backgroundColor: item.primaryColor },
                    ]}
                  />
                  <View
                    style={[
                      styles.colorStripe,
                      { backgroundColor: item.secondaryColor },
                    ]}
                  />
                </View>
                <View style={styles.teamInfo}>
                  <Text style={styles.teamNameHe}>{item.nameHe}</Text>
                  <Text style={styles.teamNameEn}>{item.nameEn}</Text>
                </View>
                <Text style={styles.leagueBadge}>
                  {leagueNames[item.league].he}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
      {showResults && query.trim().length > 0 && results.length === 0 && (
        <View style={styles.dropdown}>
          <Text style={styles.noResults}>לא נמצאו קבוצות</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    zIndex: 10,
  },
  input: {
    backgroundColor: '#1E1E2E',
    borderWidth: 2,
    borderColor: '#FFD700',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'right',
  },
  dropdown: {
    backgroundColor: '#1E1E2E',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 8,
    marginTop: 4,
    maxHeight: 250,
    overflow: 'hidden',
  },
  list: {
    maxHeight: 250,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A3E',
  },
  teamColorBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    overflow: 'hidden',
    flexDirection: 'row',
    marginRight: 10,
  },
  colorStripe: {
    flex: 1,
  },
  teamInfo: {
    flex: 1,
  },
  teamNameHe: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'right',
  },
  teamNameEn: {
    color: '#999',
    fontSize: 12,
    textAlign: 'right',
  },
  leagueBadge: {
    color: '#FFD700',
    fontSize: 10,
    backgroundColor: 'rgba(255,215,0,0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 8,
  },
  noResults: {
    color: '#666',
    textAlign: 'center',
    padding: 16,
    fontSize: 14,
  },
});
