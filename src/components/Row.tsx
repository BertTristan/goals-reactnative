import Icon from "@react-native-vector-icons/material-design-icons/static"
import type { MaterialDesignIconsIconName } from "@react-native-vector-icons/material-design-icons/static"
import { StyleSheet, Text, View } from "react-native"


type RowProps = {
    icon: MaterialDesignIconsIconName
    color: { light: string; dark: string }
    title: string
    subtitle: string
    showChevron?: boolean
    chevronColor?: string
    background?: string
    iconSize?: number
}

export const Row = ({
    icon,
    color,
    title,
    subtitle,
    showChevron = false,
    chevronColor = "#818181",
    background,
    iconSize = 22,
}: RowProps) => {

    return (
        <View style={[styles.row, background ? { backgroundColor: background } : null]}>
            <View style={[styles.iconBox, { backgroundColor: color.light }]}>
                <Icon name={icon} size={iconSize} color={color.dark} />
            </View>

            <View style={styles.texts}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.subtitle}>{subtitle}</Text>
            </View>

            {showChevron ? <Icon name="chevron-right" size={22} color={chevronColor} /> : null}
        </View>
    )
}

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        padding: 12,
        marginBottom: 10,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#EEEEEE",
    },
    iconBox: {
        width: 44,
        height: 44,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    texts: {
        flex: 1,
    },
    title: {
        fontSize: 15,
        fontWeight: "bold",
        marginBottom: 2,
    },
    subtitle: {
        fontSize: 13,
        color: "#818181",
    },
})
