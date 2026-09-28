import { getUnixTime, startOfDay, endOfDay, addDays } from "date-fns";
import { createClient } from "@libsql/client";
import { tz } from "@date-fns/tz";
import "dotenv/config";

import type { DietEntry, DietEntryStorage } from "./diet_entry";

export const db = createClient({
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN,
});

export const DietEntryStorageTurso: DietEntryStorage = {
    async getDietEntries(dateOffset) {
        const today = new Date();
        const targetDate = addDays(today, dateOffset);
        const begin = getUnixTime(startOfDay(targetDate, { in: tz("America/Denver") }));
        const end = getUnixTime(endOfDay(targetDate, { in: tz("America/Denver") }));

        const result = await db
            .execute({ sql: "SELECT * FROM diet_entry WHERE timestamp BETWEEN ? AND ?;", args: [begin, end] });
        return result.rows as unknown as DietEntry[];
    },
    async createDietEntry({ name, calories, meal }) {
        await db
            .execute({
                sql: "INSERT INTO diet_entry (name,calories,meal,timestamp) VALUES (?,?,?,?);",
                args: [name, calories, meal || null, getUnixTime(new Date())]
            });
    },
    async deleteDietEntry({ id }) {
        await db.execute({ sql: "DELETE FROM diet_entry WHERE id = ?;", args: [id] });
    },
};