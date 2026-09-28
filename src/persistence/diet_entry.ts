import { DietEntryStorageLocal } from "./diet_entry.local";
import { DietEntryStorageTurso } from "./diet_entry.turso";

export type DietEntry = {
    id: number;
    name: string;
    calories: number;
    timestamp: number;
    meal?: string;
};

export type CreateDietEntry = Omit<DietEntry, "id" | "timestamp">;
export type DeleteDietEntry = Pick<DietEntry, "id">;

export interface DietEntryStorage {
    getDietEntries: (dateOffset: number) => Promise<DietEntry[]>;
    deleteDietEntry: (payload: DeleteDietEntry) => Promise<void>;
    createDietEntry: (payload: CreateDietEntry) => Promise<void>;
}

export function getDietEntryStorage() {
    return import.meta.env.DEV
        ? DietEntryStorageLocal
        : DietEntryStorageTurso;
}