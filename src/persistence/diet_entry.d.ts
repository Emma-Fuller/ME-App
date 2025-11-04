type DietEntry = {
    id: number;
    name: string;
    calories: number;
    timestamp: number;
    meal?: string;
};

type CreateDietEntry = Omit<DietEntry, "id" | "timestamp">;
type DeleteDietEntry = Pick<DietEntry, "id">;

export interface DietEntryStorage {
    getDietEntries: () => Promise<DietEntry[]>;
    deleteDietEntry: (payload: DeleteDietEntry) => Promise<void>;
    createDietEntry: (payload: CreateDietEntry) => Promise<void>;
}