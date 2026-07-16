import { defineAction } from 'astro:actions';
import { z } from 'astro:schema';

import { createClient } from "@libsql/client";
import "dotenv/config";

import { getUnixTime } from "date-fns";

export const db = createClient({
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN,
});

import type { CreateDietEntry, DeleteDietEntry } from '../persistence/diet_entry';
import { getDietEntryStorage } from '../persistence/diet_entry';

export const server = {
    postNewDietEntry: defineAction({
        input: z.custom<CreateDietEntry>(),
        handler: getDietEntryStorage().createDietEntry
    }),
    deleteDietEntry: defineAction({
        input: z.custom<DeleteDietEntry>(),
        handler: getDietEntryStorage().deleteDietEntry
    }),
    didDaysSinceTracker: defineAction({
        input: z.number(),
        handler: async (id) => {
            const newTime = getUnixTime(new Date());
            await db
                .execute({
                    sql: "UPDATE days_since_tracker SET lastDone = ? WHERE id = ?",
                    args: [newTime, id]
                });
        }
    }),
}

// UPDATE products
// SET price = price * 1.10,
//     updated_at = datetime('now');
