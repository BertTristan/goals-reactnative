import { useEffect, useState } from "react"
import { RefreshControl, ScrollView, StyleSheet } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { colors } from "../theme/colors"
import { Header } from "../components/Header"
import { StatList } from "../components/home/StatList"
import { GoalList } from "../components/home/GoalList"
import { Loader } from "../components/home/Loader"
import { ErrorMessage } from "../components/home/ErrorMessage"
import type { ApiResponse } from "../types/api"
import { API_URL } from "../config"


export const Home = () => {
    const [data, setData] = useState<ApiResponse | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [isRefreshing, setIsRefreshing] = useState(false)
    const [hasError, setHasError] = useState(false)

    const loadData = async (isRefresh = false) => {
        if (isRefresh) {
            setIsRefreshing(true)
        } else {
            setIsLoading(true)
        }
        setHasError(false)

        try {
            const response = await fetch(API_URL)

            if (!response.ok) {
                throw new Error("Erreur API")
            }

            const json: ApiResponse = await response.json()
            setData(json)
        } catch (error) {
            console.log(error)
            setHasError(true)
        } finally {
            setIsLoading(false)
            setIsRefreshing(false)
        }
    }

    useEffect(() => {
        loadData()
    }, [])

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                refreshControl={
                    <RefreshControl
                        refreshing={isRefreshing}
                        onRefresh={() => loadData(true)}
                        colors={[colors.green.dark]}
                        tintColor={colors.green.dark}
                    />
                }
            >
                <Header subtitle="Continuez vos efforts ! 💪" icon="account-outline" />

                {isLoading ? <Loader /> : null}

                {hasError ? <ErrorMessage onRetry={() => loadData()} /> : null}

                {!isLoading && !hasError && data ? (
                    <>
                        <StatList
                            sessions={data.stats.sessions}
                            spentTime={data.stats.spentTime}
                            kcal={data.stats.kcal}
                        />
                        <GoalList goals={data.goals} />
                    </>
                ) : null}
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