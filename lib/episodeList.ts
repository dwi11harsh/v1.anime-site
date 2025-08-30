/**
 * Fetches the complete list of available episodes for an anime
 *
 * @param animeId - The anime ID
 * @param mode - The mode (sub/dub)
 * @returns Promise<string[]> - Array of episode numbers
 */
export async function episodesList(
  animeId: string,
  mode: "sub" | "dub" = "sub",
): Promise<string[]> {
  const allanimeRefr = "https://allmanga.to";
  const allanimeApi = "https://api.allanime.day/api";
  const agent =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0";

  try {
    // Get episodes list
    const episodesListGql = `query ($showId: String!) { 
        show(_id: $showId) { 
          _id availableEpisodesDetail 
        } 
      }`;

    const variables = {
      showId: animeId,
    };

    const response = await fetch(
      `${allanimeApi}?query=${encodeURIComponent(episodesListGql)}&variables=${encodeURIComponent(JSON.stringify(variables))}`,
      {
        headers: {
          "User-Agent": agent,
          Referer: allanimeRefr,
        },
      },
    );

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const responseText = await response.text();

    // Extract episodes for the selected mode
    const modeRegex = new RegExp(`"${mode}":\\[([0-9.\",]*)\\]`);
    const match = responseText.match(modeRegex);

    if (!match || !match[1]) {
      return [];
    }

    // Parse and sort episodes
    return match[1]
      .replace(/"/g, "")
      .split(",")
      .filter((episode) => episode.trim() !== "")
      .sort((a, b) => parseFloat(a) - parseFloat(b));
  } catch (error) {
    console.error("Error in episodesList:", error);
    throw error;
  }
}
