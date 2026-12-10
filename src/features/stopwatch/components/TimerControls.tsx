import { Button, StyleSheet, View } from "react-native";

type controlsProps = {
    handleStart: () => void;
    handlePause: () => void;
    handleReset: () => void;
    running: boolean;
    hasStarted: boolean;
}


export default function TimerControls({ handlePause, handleStart, handleReset, hasStarted, running }: controlsProps) {


    return (
        <View style={styles.buttons}>

            <Button
                onPress={handleStart}
                color="#1f8f5f"
                disabled={running}
                title={`${hasStarted ? "Resume" : "Start"}`}
            />

            <Button
            color="#1fa0d8"
                onPress={handlePause}
                disabled={!running}
                title="Pause"
            />

            <Button
            color="#6b7280"
                onPress={handleReset}
                title="Reset"
            />



        </View>
    )
}


const styles = StyleSheet.create({
    buttons: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 5,
        gap: 10,
    },
});