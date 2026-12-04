
import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";

export default function CameraScreen() {
    const [permission, requestPermission] = useCameraPermissions();
    const [facing, setFacing] = useState<CameraType>("back");

    function toggleCameraFacing() {
        setFacing((current) => (current === "back" ? "front" : "back"));
    }

    if (!permission) {
        return (
            <View style={styles.center}>
                <Text>Memeriksa permission kamera...</Text>
            </View>
        );
    }

    if (!permission.granted) {
        return (
            <View style={styles.center}>
                <Text style={styles.message}>Aplikasi membutuhkan akses kamera</Text>
                <Pressable style={styles.button} onPress={requestPermission}>
                    <Text style={styles.buttonText}>Izinkan Kamera</Text>
                </Pressable>
            </View>
        );
    }

    return (
        <View style={{ flex: 1 }}>
            <CameraView style={{ flex: 1 }} facing={facing} />
            <View style={styles.buttonContainer}>
                <Pressable style={styles.button} onPress={toggleCameraFacing}>
                    <Text style={styles.buttonText}>Ganti Kamera</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    center: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12 },
    message: { textAlign: "center" },
    button: { backgroundColor: "#222", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8 },
    buttonText: { color: "#fff", fontWeight: "600" },
    buttonContainer: { position: "absolute", bottom: 40, alignSelf: "center" },
});