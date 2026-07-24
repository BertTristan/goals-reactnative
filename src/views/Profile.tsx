import { ScrollView, StyleSheet } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Header } from "../components/Header"
import { ProfileCard } from "../components/profile/ProfileCard"
import { InfoList } from "../components/profile/InfoList"
import { Row } from "../components/Row"
import { colors } from "../theme/colors"
import { profile } from "../data/profile"



export const Profile = () => {

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView>
                <Header icon="cog-outline" />
                <ProfileCard name={profile.name} description={profile.description} bio={profile.bio} />
                <InfoList
                    mainGoal={profile.mainGoal}
                    targetWeight={profile.targetWeight}
                    favoriteActivity={profile.favoriteActivity}
                    level={profile.level}
                />
                <Row
                    icon="trophy-outline"
                    color={colors.green}
                    title="Continuez vos efforts !"
                    subtitle="Chaque séance vous rapproche de vos objectifs."
                    background={colors.green.light}
                    iconSize={32}
                    showChevron
                    chevronColor={colors.green.dark}
                />
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
})