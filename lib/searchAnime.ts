/**
 * Searches for anime using AllAnime API and returns results in the same format as ani-cli's search_anime()
 *
 * @param query - The search query string
 * @param mode - The translation type ('sub' or 'dub'), defaults to 'sub'
 * @returns Promise<string[]> - Array of strings in format "ID<TAB>Title (X episodes)"
 */
export async function searchAnime(
  query: string,
  mode: "sub" | "dub" = "sub",
): Promise<string[]> {
  // Define the GraphQL query
  const searchGql = `query($search: SearchInput $limit: Int $page: Int $translationType: VaildTranslationTypeEnumType $countryOrigin: VaildCountryOriginEnumType) {
      shows(search: $search limit: $limit page: $page translationType: $translationType countryOrigin: $countryOrigin) {
        edges {
          _id
          name
          availableEpisodes
          __typename
        }
      }
    }`;

  // Prepare variables for the query
  const variables = {
    search: {
      allowAdult: false,
      allowUnknown: false,
      query: query,
    },
    limit: 40,
    page: 1,
    translationType: mode,
    countryOrigin: "ALL",
  };

  // URL-encode the query and variables
  const queryParams = new URLSearchParams();
  queryParams.append("query", searchGql);
  queryParams.append("variables", JSON.stringify(variables));

  // Define request headers (mimicking the ani-cli user agent and referer)
  const headers = {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0",
    Referer: "https://allmanga.to",
  };

  try {
    // Make the API request (GET request with query parameters, like in ani-cli)
    const response = await fetch(
      `https://api.allanime.day/api?${queryParams.toString()}`,
      {
        method: "GET",
        headers: headers,
        // For Next.js API routes, you might want to add this to avoid caching issues during development
        ...(process.env.NODE_ENV === "development" && {
          cache: "no-store",
        }),
      },
    );

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    // Get the raw text response to handle potential non-standard formatting
    const responseText = await response.text();

    // Process the response to extract the required information
    // This mimics the sed commands from the original script

    // First sed: replace "Show" with newline
    let processedText = responseText.replace(/Show/g, "\n");

    // Second sed: extract ID, name, and episode count
    const results: string[] = [];

    // Create a regex that matches the pattern from the sed command
    const regex = new RegExp(
      `_id":"([^"]*)","name":"([^"]*)",.*?"${mode}":([1-9]\\d*)`,
      "g",
    );

    let match;
    while ((match = regex.exec(processedText)) !== null) {
      const id = match[1];
      let name = match[2];
      const episodeCount = match[3];

      // Third sed: remove escaped quotes
      name = name.replace(/\\"/g, '"');

      // Format: ID<TAB>Title (X episodes) - exactly like ani-cli
      results.push(`${id}\t${name} (${episodeCount} episodes)`);
    }

    return results;
  } catch (error) {
    console.error("Error in searchAnime:", error);
    throw error;
  }
}
