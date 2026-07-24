import { StyleSheet, Text, View } from "react-native"
import { StatCard } from "./StatCard"
import { colors } from "../../theme/colors"


type StatListProps = {
    sessions: number
    spentTime: number
    kcal: number
}

const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const rest = minutes % 60

    return `${hours} h ${String(rest).padStart(2, "0")}`
}

export const StatList = ({ sessions, spentTime, kcal }: StatListProps) => {

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mes statistiques</Text>

            <View style={styles.cards}>
                <StatCard
                    icon="shoe-sneaker"
                    color={colors.green}
                    value={String(sessions)}
                    unit="séances"
                    label="Total réalisé"
                />
                <StatCard
                    icon="clock-outline"
                    color={colors.blue}
                    value={formatDuration(spentTime)}
                    unit="minutes"
                    label="Temps total"
                />
                <StatCard
                    icon="fire"
                    color={colors.orange}
                    value={String(kcal)}
                    unit="kcal"
                    label="Calories brûlées"
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 24,
    },
    title: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 8,
    },
    cards: {
        flexDirection: "row",
        gap: 10,
    },
})
