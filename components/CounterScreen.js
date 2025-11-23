import React, { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function CounterScreen({ navigation }) {
  const [count, setCount] = useState(0);

  return (
    <ImageBackground
      source={require('../assets/bgg.jpg')}
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={styles.heading}></Text>

        {/* Touchable counter circle bead */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.counterCircle}
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.counterText}>{count}</Text>
        </TouchableOpacity>

        {/* Help text or space */}
        {count === 0 ? (
          <Text style={styles.subtext}>Tap bead to count!</Text>
        ) : (
          <View style={{ height: 24 }} />
        )}

        {/* Improved Reset button, stacked with the bead, NO border */}
        <TouchableOpacity
          style={styles.resetButton}
          onPress={() => setCount(0)}
          activeOpacity={0.85}
        >
          <MaterialIcons name="refresh" size={22} color="#000" />
          <Text style={styles.resetText}>Reset</Text>
        </TouchableOpacity>

        {/* Classy Gradient Navigation Button */}
        <TouchableOpacity
          style={styles.navButtonWrapper}
          activeOpacity={0.88}
          onPress={() => navigation.navigate('Surah')}
        >
          <LinearGradient
            colors={['#26c2e3', '#3578e5']}
            start={[0, 0]}
            end={[1, 1]}
            style={styles.navButton}
          >
            <MaterialCommunityIcons name="book-open-page-variant" size={24} color="#fff" />
            <Text style={styles.navButtonText}>Go to Surah</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, justifyContent: 'center' },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 24
  },
  heading: {
    fontSize: 30,
    fontWeight: '700',
    color: '#84c4a6ff',
    marginBottom: 25,
    letterSpacing: 1.2,
    textShadowColor: '#fff', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 6
  },
  counterCircle: {
    width: 120, height: 120, borderRadius: 60,
    backgroundColor: '#729a87f2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 10
  },
  counterText: {
    color: '#fff',
    fontSize: 48,
    fontWeight: 'bold',
    letterSpacing: 2
  },
  subtext: {
    color: '#276865',
    marginBottom: 16, // less than before
    fontSize: 15,
    opacity: 0.85,
    textAlign: 'center',
    minHeight: 24 // to keep consistency when gone
  },
  resetButton: {
    backgroundColor: '#f4f2f2ff',
    paddingVertical: 10,
    paddingHorizontal: 32,
    borderRadius: 26,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    elevation: 6,
    minWidth: 100
  },
  resetText: {
    color: '#000000ff',
    fontWeight: 'bold',
    fontSize: 17,
    marginLeft: 6
  },
  navButtonWrapper: {
    width: '80%',
    alignSelf: 'center',
    marginTop: 18,
    shadowColor: '#3578e5',
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 6,
  },
  navButton: {
    flexDirection: 'row', // for icon & text side-by-side
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 35,
    paddingVertical: 16,
    paddingHorizontal: 26,
  },
  navButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 19,
    letterSpacing: 1.2,
    marginLeft: 8,
    textShadowColor: '#90eccdff',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4
  }
});
