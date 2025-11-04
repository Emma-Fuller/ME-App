import { defineAction } from 'astro:actions';
import { z } from 'astro:schema';

import type { CreateDietEntry, DeleteDietEntry } from '../persistence/diet_entry';
import { DietEntryStorageTurso } from '../persistence/diet_entry.turso';

export const server = {
    postNewDietEntry: defineAction({
        input: z.custom<CreateDietEntry>(),
        handler: DietEntryStorageTurso.createDietEntry
    }),
    deleteDietEntry: defineAction({
        input: z.custom<DeleteDietEntry>(),
        handler: DietEntryStorageTurso.deleteDietEntry
    }),
}