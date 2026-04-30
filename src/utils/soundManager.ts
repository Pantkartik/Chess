import { Audio } from 'expo-av';

const sounds = {
  // move: require('../assets/sounds/move.mp3'),
  // capture: require('../assets/sounds/capture.mp3'),
  // check: require('../assets/sounds/check.mp3'),
  // checkmate: require('../assets/sounds/checkmate.mp3'),
  // castle: require('../assets/sounds/castle.mp3'),
};

class SoundManager {
  private static instance: SoundManager;
  private soundObjects: { [key: string]: Audio.Sound } = {};
  private enabled: boolean = true;

  private constructor() {}

  static getInstance() {
    if (!SoundManager.instance) {
      SoundManager.instance = new SoundManager();
    }
    return SoundManager.instance;
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  async playSound(soundName: keyof typeof sounds) {
    if (!this.enabled) return;

    try {
      const soundAsset = sounds[soundName as keyof typeof sounds];
      if (!soundAsset) return;
      const { sound } = await Audio.Sound.createAsync(soundAsset);
      await sound.playAsync();
      
      // Unload sound after playing to free up memory
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          sound.unloadAsync();
        }
      });
    } catch (error) {
      console.log('Error playing sound:', error);
    }
  }
}

export default SoundManager.getInstance();
