import Icon from "@react-native-vector-icons/material-design-icons/static"
import { Pressable, StyleSheet, Text, View } from "react-native"
import { colors } from "../../theme/colors"


type ProfileCardProps = {
    name: string
    description: string
    bio: string
}

export const ProfileCard = ({ name, description, bio }: ProfileCardProps) => {

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mon profil</Text>

            <View style={styles.card}>
                <View style={styles.avatar}>
                    <Icon name="account" size={66} color={colors.green.dark} />
                </View>

                <View style={styles.infos}>
                    <Text style={styles.name}>{name}</Text>
                    <Text style={styles.description}>{description}</Text>
                    <Text style={styles.bio}>{bio}</Text>

                    <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
                        {({ pressed }) => (
                            <>
                                <Icon
                                    name="pencil-outline"
                                    size={16}
                                    color={pressed ? '#fff' : colors.green.dark}
                                />
                                <Text style={[styles.buttonText, pressed && styles.buttonTextPressed]}>
                                    Modifier
                                </Text>
                            </>
                        )}
                    </Pressable>
                </View>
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
    card: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
        padding: 16,
        paddingRight: '10%',
    },
    avatar: {
        width: 116,
        height: 116,
        borderRadius: 58,
        backgroundColor: colors.green.light,
        alignItems: "center",
        justifyContent: "center",
    },
    infos: {
        flex: 1,
        gap: 2,
    },
    name: {
        fontSize: 20,
        fontWeight: "bold",
    },
    description: {
        fontSize: 14,
        color: colors.green.dark,
    },
    bio: {
        fontSize: 13,
        lineHeight: 18,
        color: "#818181",
        marginTop: 4,
    },
    button: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 6,
        marginTop: 10,
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.green.dark,
    },
    buttonPressed: {
        backgroundColor: colors.green.dark,
    },
    buttonText: {
        fontSize: 13,
        fontWeight: "600",
        color: colors.green.dark,
    },
    buttonTextPressed: {
        color: '#fff',
    },
})
