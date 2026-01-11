import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AppState {
    totalTasbih: number
    completedAthkar: string[]
    incrementTotal: () => void
    addCompletedThikr: (id: string) => void
    resetStats: () => void
}

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            totalTasbih: 0,
            completedAthkar: [],
            incrementTotal: () => set((state) => ({ totalTasbih: state.totalTasbih + 1 })),
            addCompletedThikr: (id) => set((state) => ({
                completedAthkar: state.completedAthkar.includes(id)
                    ? state.completedAthkar
                    : [...state.completedAthkar, id]
            })),
            resetStats: () => set({ totalTasbih: 0, completedAthkar: [] }),
        }),
        {
            name: 'noor-storage',
        }
    )
)
