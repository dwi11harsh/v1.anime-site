import { searchAnime } from "@/lib/searchAnime";
import { AnimeSearchSchema } from "@/zod/animeSearchSchema";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  // Infer the AnimeSearchQuery type using zod
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("query");
  const mode = searchParams.get("mode") || "sub";

  const parsed = AnimeSearchSchema.safeParse({ query, mode });

  if (parsed.data) {
    let result = await searchAnime(parsed.data.query, parsed.data.mode);
    console.log("parsed data:", result);
    return NextResponse.json(result);
  } else {
    console.log("error while parsing search query: ", parsed.error);
    return NextResponse.json(parsed.error);
  }
}
