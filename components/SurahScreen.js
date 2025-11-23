import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import { Audio } from 'expo-av';
import { LinearGradient } from 'expo-linear-gradient';

// Replace file extensions with .mp3 for compatibility
const surahs = [
  {
    name: 'Ayatul Kursi',
    arabic: 'آية الكرسي',
    file: require('../assets/ayatul_kursi.mp3'),
    image: 'https://static.vecteezy.com/system/resources/previews/019/195/449/original/islamic-mosque-icon-free-vector.jpg'
  },
  {
    name: 'Dua Hizbul Bahar',
    arabic: 'حزب البحر',
    file: require('../assets/dua_hizbul_bahar.mp3'),
    image: 'https://static.vecteezy.com/system/resources/thumbnails/024/608/590/small/masjid-mosque-line-green-icon-free-vector.jpg'
  },
  {
    name: '99 Names of Allah',
    arabic: 'أسماء الله الحسنى',
    file: require('../assets/99_names_of_allah.mp3'),
    image: 'https://static.vecteezy.com/system/resources/thumbnails/023/420/314/small/islamic-icon-minarets-mosque-free-vector.jpg'
  }
];

// useEffect(() => {
//   Audio.setAudioModeAsync({
//     allowsRecordingIOS: false,
//     staysActiveInBackground: true,
//     interruptionModeIOS: Audio.INTERRUPTION_MODE_IOS_DUCK_OTHERS,
//     playsInSilentModeIOS: true,
//     shouldDuckAndroid: true,
//     interruptionModeAndroid: Audio.INTERRUPTION_MODE_ANDROID_DUCK_OTHERS,
//     playThroughEarpieceAndroid: false
//   });
// }, []);
export default function SurahScreen({ navigation }) {
  const [playingIdx, setPlayingIdx] = useState(-1);
  const soundRef = useRef(null);

  const playAudio = async (idx) => {
    try {
      // Stop any playing sound before starting new
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      }
      const { sound } = await Audio.Sound.createAsync(surahs[idx].file);
      soundRef.current = sound;
      setPlayingIdx(idx);

      await sound.playAsync();
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          setPlayingIdx(-1);
          sound.unloadAsync();
          soundRef.current = null;
        }
      });
    } catch (e) {
      Alert.alert('Could not play audio!');
      setPlayingIdx(-1);
      soundRef.current = null;
    }
  };

  const stopAudio = async () => {
    if (soundRef.current) {
      await soundRef.current.unloadAsync();
      soundRef.current = null;
    }
    setPlayingIdx(-1);
  };

  return (
    <LinearGradient colors={['#e7fbe4', '#d5ebfd', '#ebfefc']} style={styles.bgGradient}>
      <Text style={styles.header}>Bedtime Surahs</Text>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {surahs.map((surah, idx) => (
          <View style={styles.tile} key={idx}>
            <Image source={{ uri: surah.image }} style={styles.tileIcon} />
            <View style={styles.tileInfo}>
              <Text style={styles.tileName}>{surah.name}</Text>
              <Text style={styles.tileArabic}>{surah.arabic}</Text>
            </View>
            {playingIdx === idx ? (
              <TouchableOpacity style={styles.playBtn} onPress={stopAudio}>
                <Text style={styles.playBtnText}>❚❚</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.playBtn} onPress={() => playAudio(idx)}>
                <Text style={styles.playBtnText}>▶</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
        <TouchableOpacity style={styles.navButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Back to Counter</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  bgGradient: { flex: 1 },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#21a179',
    textAlign: 'center',
    marginTop: 35,
    marginBottom: 15
  },
  scrollContainer: { paddingHorizontal: 12, paddingBottom: 30 },
  tile: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f7fefc',
    borderRadius: 14,
    marginVertical: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    elevation: 1,
    shadowColor: '#18995c',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 6
  },
  tileIcon: {
    width: 38,
    height: 38,
    borderRadius: 9,
    marginRight: 13,
    borderWidth: 0.8,
    borderColor: '#21a179'
  },
  tileInfo: { flex: 1 },
  tileName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#18995c',
    letterSpacing: 1
  },
  tileArabic: {
    fontSize: 13,
    color: '#3578e5',
    fontWeight: '400'
  },
  playBtn: {
    backgroundColor: '#21a179',
    borderRadius: 23,
    padding: 8,
    marginLeft: 10
  },
  playBtnText: {
    color: '#fff',
    fontSize: 19,
    fontWeight: 'bold'
  },
  navButton: {
    backgroundColor: '#3578e5DD',
    borderRadius: 40,
    paddingVertical: 11,
    paddingHorizontal: 38,
    marginTop: 20,
    elevation: 1,
    alignSelf: 'center'
  },
  backText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
    letterSpacing: 2
  }
});
