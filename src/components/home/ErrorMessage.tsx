import Icon from "@react-native-vector-icons/material-design-icons/static"
import { Pressable, StyleSheet, Text, View } from "react-native"
import { colors } from "../../theme/colors"


type ErrorMessageProps = {
    onRetry: () => void
}

export const ErrorMessage = ({ onRetry }: ErrorMessageProps) => {

    return (
        <View style={styles.container}>
            <Icon name="cloud-off-outline" size={40} color={colors.orange.dark} />

            <Text style={styles.title}>Impossible de récupérer vos données sportives.</Text>
            <Text style={styles.text}>Vérifiez votre connexion et réessayez.</Text>

            <Pressable
                onPress={onRetry}
                style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            >
                {({ pressed }) => (
                    <Text style={[styles.buttonText, pressed && styles.buttonTextPressed]}>
                        Réessayer
                    </Text>
                )}
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 48,
        gap: 8,
    },
    title: {
        fontSize: 15,
        fontWeight: "bold",
        textAlign: "center",
        marginTop: 8,
    },
    text: {
        fontSize: 13,
        color: "#818181",
        textAlign: "center",
    },
    button: {
        marginTop: 16,
        paddingVertical: 10,
        paddingHorizontal: 24,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.green.dark,
    },
    buttonPressed: {
        backgroundColor: colors.green.dark,
    },
    buttonText: {
        fontSize: 14,
        fontWeight: "600",
        color: colors.green.dark,
    },
    buttonTextPressed: {
        color: colors.green.light,
    },
})
