import Icon from "@react-native-vector-icons/material-design-icons/static"
import type { MaterialDesignIconsIconName } from "@react-native-vector-icons/material-design-icons/static"
import { StyleSheet, Text, View } from "react-native"
import { colors } from "../theme/colors"


type HeaderProps = {
    icon: MaterialDesignIconsIconName
    subtitle?: string
}

export const Header = ({ icon, subtitle }: HeaderProps) => {

    return (
        <View style={styles.container}>
            <View style={styles.texts}>
                <Text style={styles.title}>Goals</Text>
                {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
            </View>
            <Icon name={icon} size={26} color={colors.green.dark} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 16,
        marginBottom: 24,
    },
    texts: {
        flex: 1,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
    },
    subtitle: {
        fontSize: 14,
        color: "#818181",
        marginTop: 2,
    },
})
