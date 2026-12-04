
import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import * as DocumentPicker from "expo-document-picker";

export default function DocumentScreen() {
    const [document, setDocument] =
        useState<DocumentPicker.DocumentPickerAsset | null>(null);

    async function pickDocument() {
        const result = await DocumentPicker.getDocumentAsync({});
        if (!result.canceled) {
            setDocument(result.assets[0]);
        }
    }

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Document Access</Text>

            <Pressable style={styles.button} onPress={pickDocument}>
                <Text style={styles.buttonText}>Pilih Dokumen</Text>
            </Pressable>


            {document && (

                <View style={styles.result}>

                    <Text style={styles.label}>Nama File</Text>
                    <Text style={styles.value}>{document.name}</Text>

                    <Text style={styles.label}>Ukuran</Text>
                    <Text style={styles.value}>
                        {document.size ? `${document.size} bytes` : "Tidak diketahui"}
                    </Text>

                    <Text style={styles.label}>MIME Type</Text>
                    <Text style={styles.value}>
                        {document.mimeType ?? "Tidak diketahui"}
                    </Text>

                    <Text style={styles.label}>URI</Text>
                    <Text style={styles.uri}>{document.uri}</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "#f2f2f2" },
    title: { fontSize: 26, fontWeight: "bold", marginBottom: 16 },
    button: { backgroundColor: "#222", padding: 14, borderRadius: 8, alignItems: "center" },
    buttonText: { color: "#fff", fontWeight: "600" },
    result: { marginTop: 24, padding: 16, backgroundColor: "#e8e8e8", borderRadius: 8 },
    label: { fontSize: 12, color: "#666", marginTop: 8 },
    value: { fontSize: 16, fontWeight: "bold" },
    uri: { fontSize: 11, color: "#333" },
});