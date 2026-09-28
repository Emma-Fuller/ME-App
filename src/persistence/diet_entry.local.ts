import type { DietEntry, DietEntryStorage } from "./diet_entry";
import { getUnixTime, startOfDay, endOfDay, addDays } from "date-fns";
import { tz } from "@date-fns/tz";

import Database from "better-sqlite3";
const db = new Database("me-app.db");

export const DietEntryStorageLocal: DietEntryStorage = {
    async getDietEntries(dateOffset) {
        const today = new Date();
        const targetDate = addDays(today, dateOffset);
        const begin = getUnixTime(startOfDay(targetDate, { in: tz("America/Denver") }));
        const end = getUnixTime(endOfDay(targetDate, { in: tz("America/Denver") }));

        return db
            .prepare("SELECT * FROM diet_entry WHERE timestamp BETWEEN @begin AND @end;")
            .all({ begin, end }) as DietEntry[];
    },
    async createDietEntry({ name, calories, meal }) {
        db
            .prepare("INSERT INTO diet_entry (name,calories,meal,timestamp) VALUES (@name,@calories,@meal,@timestamp);")
            .run({ name, calories, meal, timestamp: getUnixTime(new Date()) });
    },
    async deleteDietEntry({ id }) {
        db
            .prepare("DELETE FROM diet_entry WHERE id = @id;")
            .run({ id });
    },
};