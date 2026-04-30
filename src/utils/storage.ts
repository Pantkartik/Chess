import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  SETTINGS: 'chess_settings',
  LAST_GAME: 'chess_last_game',
};

export const storage = {
  saveSettings: async (settings: any) => {
    try {
      await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Error saving settings', e);
    }
  },

  getSettings: async () => {
    try {
      const data = await AsyncStorage.getItem(KEYS.SETTINGS);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Error getting settings', e);
      return null;
    }
  },

  saveGameState: async (state: any) => {
    try {
      await AsyncStorage.setItem(KEYS.LAST_GAME, JSON.stringify(state));
    } catch (e) {
      console.error('Error saving game state', e);
    }
  },

  getGameState: async () => {
    try {
      const data = await AsyncStorage.getItem(KEYS.LAST_GAME);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Error getting game state', e);
      return null;
    }
  },
};
