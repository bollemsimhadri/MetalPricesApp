import { View, Text, StyleSheet } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { getIcon } from '../utils/getMetalIcon';

export const DetailsScreen = ({ route }) => {
    const { metalData, darkMode } = route.params;

    const theme = {
        background: darkMode ? "#121212" : "#f5f5f5",
        card: darkMode ? "#1e1e1e" : "#ffffff",
        text: darkMode ? "#ffffff" : "#333",
    };

    const currentDate = new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={styles.header}>
                <MaterialCommunityIcons
                    name={getIcon(metalData.name).name}
                    size={40}
                    color={getIcon(metalData.name).color}
                />
                <Text style={[styles.title, { color: theme.text }]}>
                    {metalData.name} Details
                </Text>
            </View>

            <View style={[styles.card, { backgroundColor: theme.card }]}>
                <View style={styles.row}>
                    <MaterialCommunityIcons
                        name={getIcon(metalData.name).name}
                        size={150}
                        color={getIcon(metalData.name).color}
                    />
                    <View style={styles.details}>
                        <Text style={[styles.text, { color: theme.text }]}>Price: ₹ {metalData.price}</Text>
                        <Text style={[styles.text, { color: theme.text }]}>Previous Open: ₹ {metalData.open}</Text>
                        <Text style={[styles.text, { color: theme.text }]}>Previous Close: ₹ {metalData.close}</Text>
                        <Text style={[styles.text, { color: theme.text }]}>Date: {currentDate}</Text>
                        <Text style={[styles.text, { color: theme.text }]}>Time: {metalData.timestamp}</Text>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 15 },
    header: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 15 },
    title: { fontSize: 22, fontWeight: "bold" },
    card: { padding: 20, borderRadius: 12, elevation: 4 },
    row: { flexDirection: "row", alignItems: "center" },
    details: { flex: 1, marginLeft: 60 },
    text: { fontSize: 16, marginVertical: 6 },
});