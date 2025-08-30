/**
 * Shows countdown to next episode release
 *
 * @param query - Anime title to search for
 * @returns Promise<string> - Formatted countdown information
 */
export async function timeUntilNextEp(query: string): Promise<string> {
  const animeschedule = "https://animeschedule.net";

  try {
    const encodedQuery = encodeURIComponent(query);
    const response = await fetch(
      `${animeschedule}/api/v3/anime?q=${encodedQuery}`,
    );

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();

    if (!data || data.length === 0) {
      return "No anime found with that title";
    }

    // Get the first result's route
    const animeRoute = data[0].route;

    // Fetch the anime page
    const animeResponse = await fetch(`${animeschedule}/anime/${animeRoute}`);
    const animeHtml = await animeResponse.text();

    // Extract relevant information using regex
    const englishTitle =
      animeHtml.match(/<h1 class="english-title">([^<]*)<\/h1>/)?.[1] || "";
    const japaneseTitle =
      animeHtml.match(/<h1 class="main-title">([^<]*)<\/h1>/)?.[1] || "";
    const nextRawRelease =
      animeHtml.match(/countdown-time-raw" datetime="([^"]*)">/)?.[1] || "";
    const nextSubRelease =
      animeHtml.match(/countdown-time" datetime="([^"]*)">/)?.[1] || "";

    let status = "Ongoing";
    let statusColor = "\x1b[1;33m"; // Yellow

    if (!nextRawRelease && !nextSubRelease) {
      status = "Finished";
      statusColor = "\x1b[1;32m"; // Green
    }

    // Format the output
    let result = "";
    if (englishTitle) result += `English Title: ${englishTitle}\n`;
    if (japaneseTitle) result += `Japanese Title: ${japaneseTitle}\n`;
    if (nextRawRelease) result += `Next Raw Release: ${nextRawRelease}\n`;
    if (nextSubRelease) result += `Next Sub Release: ${nextSubRelease}\n`;
    result += `Status: ${statusColor}${status}\x1b[0m\n`;

    return result;
  } catch (error) {
    console.error("Error in timeUntilNextEp:", error);
    throw error;
  }
}
