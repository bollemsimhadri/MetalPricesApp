import { TouchableOpacity, Text, StyleSheet, View, Switch } from 'react-native';
import { useNavigation } from '@react-navigation/native'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { getIcon } from '../utils/getMetalIcon'

export const MetalCard = ({ data, metal, loading, error, darkMode }) => {
    const navigation = useNavigation();

    const theme = {
        background: darkMode ? "#1e1e1e" : "#ffffff",
        text: darkMode ? "#ffffff" : "#333",
    };

    const handlePress = () => {
        if (data && !loading && !error) {
            navigation.navigate("Details", { metalData: data, darkMode })
        }
    };

    return (
        <TouchableOpacity
            style={[styles.card, { backgroundColor: theme.background }, (loading || error) && styles.disabledCard]}
            onPress={handlePress}
            activeOpacity={0.7}
            disabled={!data || loading || error}
        >
            <View style={styles.header}>
                <MaterialCommunityIcons
                    name={getIcon(metal).name}
                    size={26}
                    color={getIcon(metal).color}
                />
                <Text style={[styles.title, { color: theme.text }]}>{metal}</Text>
            </View>

            {loading && <Text style={styles.loading}>Loading...</Text>}
            {error && <Text style={styles.error}>{error}</Text>}
            {data && !loading && !error && (
                <View>
                    <Text style={[styles.price, { color: theme.text }]}>₹ {data.price}</Text>
                    <Text style={[styles.time, { color: theme.text }]}>{data.timestamp}</Text>
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        padding: 15,
        marginVertical: 8,
        borderRadius: 12,
        elevation: 3,
    },
    disabledCard: {
        opacity: 0.6,
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
    },
    price: {
        fontSize: 16,
        marginTop: 5,
    },
    time: {
        fontSize: 12,
        marginTop: 5,
    },
    loading: {
        fontSize: 14,
        color: "blue",
        marginTop: 5,
    },
    error: {
        fontSize: 14,
        color: "red",
        marginTop: 5,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginBottom: 5,
    },
});