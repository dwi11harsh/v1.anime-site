import { z } from "zod";

// Request query parameters schema
export const AnimeSearchSchema = z.object({
  query: z.string().min(1, "Search query is required"),
  mode: z.enum(["sub", "dub"]).optional().default("sub"),
});

export type AnimeSearchQuery = z.infer<typeof AnimeSearchSchema>;
