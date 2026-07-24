import Icon from "@react-native-vector-icons/material-design-icons/static"
import type { MaterialDesignIconsIconName } from "@react-native-vector-icons/material-design-icons/static"
import { StyleSheet, Text, View } from "react-native"


type StatCardProps = {
    icon: MaterialDesignIconsIconName
    color: { light: string; dark: string }
    value: string
    unit: string
    label: string
}

export const StatCard = ({ icon, color, value, unit, label }: StatCardProps) => {

    return (
        <View style={styles.card}>
            <View style={[styles.iconCircle, { backgroundColor: color.light }]}>
                <Icon name={icon} size={34} color={color.dark} />
            </View>

            <Text style={[styles.value, { color: color.dark }]}>{value}</Text>
            <Text style={styles.unit}>{unit}</Text>
            <Text style={styles.label}>{label}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        alignItems: "center",
        paddingVertical: 16,
        paddingHorizontal: 8,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#EEEEEE",
    },
    iconCircle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 12,
    },
    value: {
        fontSize: 20,
        fontWeight: "bold",
    },
    unit: {
        fontSize: 12,
        marginTop: 2,
    },
    label: {
        fontSize: 11,
        color: "#818181",
        textAlign: "center",
        marginTop: 2,
    },
})
