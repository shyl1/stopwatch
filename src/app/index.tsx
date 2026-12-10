import TimerControls from "@/features/stopwatch/components/TimerControls";
import TimerDisplay from "@/features/stopwatch/components/TimerDisplay";
import { formatTime } from "@/features/stopwatch/utils/formatTime";
import { useEffect, useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function StopwatchScreen() {
  // parent to pass things to time display , buttons , laps

  // elapesd
  const [elapsed, setElapsed] = useState(0);
  // running 
  const [running, setRunning] = useState(false);
  // to konw if the watch is idle or paused
  const [hasStarted, setHasStarted] = useState(false);
  // recodring laps
  const [laps, setLaps] = useState<number[]>([]);

  // using ref to to re-render when starting 
  const startTimeRef = useRef(0);

  const lastLapTimeRef = useRef(0);


  // need to change elapsed 
  useEffect(() => {
    if (!running) return;


    startTimeRef.current = Date.now() - elapsed;

    const id = setInterval(() => {
      setElapsed(Date.now() - startTimeRef.current);
    }, 10);


return () => clearInterval(id);
  }, [running]);



  const handleStart = () => {
    setRunning(true);
    setHasStarted(true);
  }
  const handlePause = () => {
    setRunning(false);
  }
  const handleReset = () => {
    setRunning(false);
    setElapsed(0);
    setHasStarted(false);
     setLaps([]);
  lastLapTimeRef.current = 0;
  }

  const handleLap = () => {
  const lapTime = elapsed - lastLapTimeRef.current;

  setLaps(prev => [...prev, lapTime]);

  lastLapTimeRef.current = elapsed;
};


  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.card}>
        <TimerDisplay elapsed={elapsed} />
        <TimerControls handleStart={handleStart} handlePause={handlePause} handleReset={handleReset} running={running} hasStarted={hasStarted}  />
      </View>


      <Pressable
          onPress={handleLap}
          disabled={!running}
          style={[styles.lapButton, !running && styles.disabled]}>
          <Text style={styles.lapButtonText}>Lap</Text>
        </Pressable>


          <ScrollView style={styles.laps} contentContainerStyle={styles.lapsContent}>
          {laps.map((lap, i) => (
            <Text key={i} style={styles.lapText}>
              {`Lap ${i + 1}    ${formatTime(lap)}`}
            </Text>
          ))}
        </ScrollView>
    </SafeAreaView>
  )
}



const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f3f4f8",
    padding: 50,
    alignItems: "center",
    justifyContent: "center"
  },
  card: {
    justifyContent: "space-between",
    alignItems: "center"
  },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  disabled: { opacity: 0.4 },
  lapButton: {
    marginTop:18,
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 999,
    borderWidth: 1.5,
     color: '#333',
    marginBottom: 16,
  },
  lapButtonText: { color: '#333', fontWeight: '600' },
  laps: { alignSelf: 'stretch' },
  lapsContent: { alignItems: 'center', gap: 4 },
  lapText: { color: '#c7cbe8', fontSize: 16 },
});
