import { useState, useEffect } from 'react'
import { ScrollView, View, Text, StyleSheet, Switch } from 'react-native'
import { MetalCard } from '../components/MetalCard'
import { getMetalData } from '../services/api'

export const HomeScreen = () => {
    const [data, setData] = useState({});
    const [loading, setLoading] = useState({});
    const [error, setError] = useState({});
    const [darkMode, setDarkMode] = useState(false); 

    const metals = ["Gold", "Silver", "Platinum", "Palladium"];

    const theme = {
        background: darkMode ? "#121212" : "#f5f5f5",
        text: darkMode ? "#ffffff" : "#333",
    };

    const fetchData = async (metal) => {
        setLoading(prev => ({ ...prev, [metal]: true }));
        try {
            const result = await getMetalData(metal);
            setData(prev => ({ ...prev, [metal]: result }));
            setError(prev => ({ ...prev, [metal]: null }));
        } catch (err) {
            setError(prev => ({ ...prev, [metal]: err.message || "Error loading" }));
        } finally {
            setLoading(prev => ({ ...prev, [metal]: false }));
        }
    };

    useEffect(() => {
        metals.forEach(fetchData);
        const interval = setInterval(() => {
            metals.forEach(fetchData);
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={styles.header}>
                <Text style={[styles.headerText, { color: theme.text }]}>Metal Prices</Text>
                <View style={styles.toggleContainer}>
                    <Text style={[styles.title, { color: theme.text }]}>{darkMode ? "DarkMode" : "LightMode"}</Text>
                    <Switch value={darkMode} onValueChange={setDarkMode} />
                </View>
            </View>

            {metals.map((metal) => (
                <MetalCard
                    key={metal}
                    metal={metal}
                    data={data[metal]}
                    loading={loading[metal]}
                    error={error[metal]}
                    darkMode={darkMode} 
                />
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 15,
    },
    headerText: {
        fontSize: 24,
        fontWeight: "bold",
    },
    toggleContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },
});