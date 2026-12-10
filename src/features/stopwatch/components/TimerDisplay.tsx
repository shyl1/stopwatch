import { StyleSheet, Text, View } from "react-native";
import { formatTime } from "../utils/formatTime";


type TimerProps = {
    elapsed: number;
}


export default function TimerDisplay({ elapsed }: TimerProps) {
    // display timing in hh:mm:ss format 
    return (
        <View style={styles.card}>
            <Text style={styles.icon}>⏱️</Text>
            <Text style={styles.time}>{formatTime(elapsed)}</Text>
        </View>
    )
}


const styles = StyleSheet.create({
    card: {
        padding: 16,
        backgroundColor: 'black',
        justifyContent: "center",
        borderRadius: 20,
        alignItems: "center"
    },
    icon: {
        fontSize: 45,
    },
    time: {
        fontSize: 50,
        fontVariant: ['tabular-nums'],
        fontWeight: '700',
        color: '#fff',
        marginVertical: 24,
    }

});