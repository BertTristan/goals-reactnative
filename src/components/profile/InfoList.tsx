import { StyleSheet, Text, View } from "react-native"
import { Row } from "../Row"
import { colors } from "../../theme/colors"


type InfoListProps = {
    mainGoal: string
    targetWeight: number
    favoriteActivity: string
    level: string
}

export const InfoList = ({ mainGoal, targetWeight, favoriteActivity, level }: InfoListProps) => {

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mes informations</Text>

            <Row
                icon="target"
                color={colors.green}
                title="Objectif principal"
                subtitle={mainGoal}
            />
            <Row
                icon="scale-bathroom"
                color={colors.green}
                title="Objectif de poids"
                subtitle={`${targetWeight} kg`}
            />
            <Row
                icon="shoe-sneaker"
                color={colors.green}
                title="Activité favorite"
                subtitle={favoriteActivity}
            />
            <Row
                icon="chart-bar"
                color={colors.green}
                title="Niveau sportif"
                subtitle={level}
            />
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
