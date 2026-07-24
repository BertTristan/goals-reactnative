import { StyleSheet, Text, View } from "react-native"
import { Row } from "../Row"
import { colors } from "../../theme/colors"
import type { Goal } from "../../types/api"


type GoalListProps = {
    goals: Goal[]
}

const palette = [colors.green, colors.orange, colors.blue]

export const GoalList = ({ goals }: GoalListProps) => {

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mes objectifs</Text>

            {goals.map((goal, index) => (
                <Row
                    key={index}
                    icon="target"
                    color={palette[index % palette.length]}
                    title={goal.title}
                    subtitle={goal.target}
                    showChevron
                />
            ))}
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
})
