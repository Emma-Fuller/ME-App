import { defineAction } from 'astro:actions';
import { z } from 'astro:schema';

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
}