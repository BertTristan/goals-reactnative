export type Goal = {
    title: string;
    target: string;
}

export type Stats = {
    sessions: number;
    spentTime: number;
    kcal: number;
}

export type ApiResponse = {
    stats: Stats;
    goals: Goal[];
}
