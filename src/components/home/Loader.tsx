import { ActivityIndicator, StyleSheet, Text, View } from "react-native"
import { colors } from "../../theme/colors"


export const Loader = () => {

    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color={colors.green.dark} />
            <Text style={styles.text}>Chargement de votre activité...</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 48,
        gap: 12,
    },
    text: {
        fontSize: 14,
        color: "#818181",
    },
})
