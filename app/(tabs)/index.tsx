import { Image } from 'expo-image';
import { Platform, StyleSheet, TouchableOpacity } from 'react-native';
import { useState, useRef } from 'react';
import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';



export default function HomeScreen() {
  
  /* counter (contains the count... siguro? AHAHAHA)*/
  const [count, setCount] = useState(100);
  const timerRef = useRef(null);

  /*Increment and Decrement Function*/
  const increment = () => setCount(prevCount => prevCount + 1);
  const decrement = () => setCount(prevCount => prevCount - 1);
  const reset = () => setCount(100);

  /* Continuous loop helper functions */
  const startAction = (actionFunction: { (): void; (): void; (): void; }) => {
    // Avoid double intervals if user spams the press
    if (timerRef.current) return;

    // Fires instantly on initial tap down
    actionFunction();

    // Loops the function every 100ms while held down
    timerRef.current = setInterval(actionFunction, 100);
  };

  const stopAction = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  return (
    /* parent class*/
    <ThemedView style={styles.container}>

      {/*Parent Screenn Orange*/}
      <ThemedView style={styles.parent_container}>
        {/* Count Container */}
        <ThemedView style={styles.counter_container}>
          <ThemedText style={styles.counter}>
            {count}
          </ThemedText>
        </ThemedView>
          
          <ThemedView style={styles.what}>
            <ThemedText style={styles.say}>
              nipindon mo na sya ng {count} times
            </ThemedText>
            
            {/* Conditional logic to display emojis and GIF when count is 67 */}
            {count === 67 && (
              <ThemedView style={styles.gifSection}>
                
                {/* GIF/Image Placeholder container */}
                <ThemedView style={styles.gifPlaceholder}>

                    <Image 
                      source={require('@/assets/images/67.gif')} 
                      style={styles.gifImage} 
                    />
                </ThemedView>
              </ThemedView>
            )}
          </ThemedView>

          <ThemedView style={styles.title_container} >
            <ThemedText style={styles.counter_title}>
              COUNTER NA MALUPET
            </ThemedText>
          </ThemedView>

        {/*Buttons */}
        <ThemedView style={styles.buttonRow}>
          
          {/* + Button */}
          <TouchableOpacity 
            style={[styles.button, styles.incrementBtn]} 
            onPressIn={() => startAction(increment)}
            onPressOut={stopAction}
          >
            <ThemedText style={styles.buttonSign}>+</ThemedText>
          </TouchableOpacity>

              {/* ULET (Reset) Button */}
          <TouchableOpacity style={[styles.button, styles.resetBtn]} onPress={reset}>
            <ThemedText style={styles.buttonSign}>ULET</ThemedText>
          </TouchableOpacity>

          {/* - Button */}
          <TouchableOpacity 
            style={[styles.button, styles.decrementBtn]} 
            onPressIn={() => startAction(decrement)}
            onPressOut={stopAction}
          >
            
            <ThemedText style={styles.buttonSign}>-</ThemedText>
          </TouchableOpacity>

          
        </ThemedView>
      </ThemedView>

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: 'white',
    flex: 1,
  },
  parent_component: {
    backgroundColor: 'black',
    color: 'white',
    bottom: 263,
    paddingHorizontal: 15,
    paddingVertical: 3,
    fontWeight: 'bold',
    borderRadius: 12,
    fontSize: 13,
  },
  parent_container: {
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: 20,
    width: 350,
    height: 520, // Increased height slightly to accommodate the new GIF layout space
    top: 230,
    backgroundColor: "black",
    borderColor: 'black',
  },
  counter_container: {
    top: 20,
    justifyContent: 'center', 
    alignItems: 'center',     
    borderColor: 'orablacknge',
    backgroundColor:'gray',
    borderWidth: 1,
    width: 300,
    height: 100,
    borderRadius: 25,
  },
  counter: {
    fontSize: 45,
    paddingTop: 25,
    color: 'white',
    fontWeight: 'bold',
  },
  buttonRow: {
    position: 'absolute',
    top: 430, // Slightly adjusted to keep your layout balanced
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: 'black'
  },
  button: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 15,
    elevation: 3, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  incrementBtn: {
    backgroundColor: '#34C759',
  },
  decrementBtn: {
    backgroundColor: '#ff0000',
  },
  resetBtn: {
    backgroundColor: 'orange',
  },
  buttonSign: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  what: {
    top: 30,
    padding: 20,
    width: 300,
    borderRadius: 25,
    backgroundColor: 'gray',
    alignItems: 'center', 
  },
  say: {
    fontSize:18,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center', 
  },
  gifSection: {
    alignItems: 'center',
    marginTop: 10,
    backgroundColor: 'transparent',
    width: '100%',
  },
  emojiText: {
    fontSize: 32,
    marginBottom: 8,
  },
  gifPlaceholder: {
    width: 140,
    height: 100,
    backgroundColor: '#444',
    borderWidth: 2,
    borderColor: 'orange',
    borderStyle: 'dashed',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#aaa',
    fontSize: 11,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  gifImage: {
    width: '100%',
    height: '100%',
    borderRadius: 13,
  },
  title_container: {
    top: 45,
    backgroundColor: 'black'
  },
  counter_title: {
    fontSize: 20,
    paddingTop: 10,
    color: 'white',
    fontWeight: 'bold'
  }
});
