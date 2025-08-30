import { getLinks } from "./getLinks";
import { providerInit } from "./providerInit";

/**
 * Generates links based on given provider
 *
 * @param providerNumber - The provider number (1-4)
 * @param animeId - The anime ID
 * @param episodeNumber - The episode number
 * @param mode - The mode (sub/dub)
 * @returns Promise<string> - Formatted links string
 */
export async function generateLink(
  providerNumber: number,
  animeId: string,
  episodeNumber: string,
  mode: "sub" | "dub",
): Promise<string> {
  const allanimeRefr = "https://allmanga.to";
  const allanimeApi = "https://api.allanime.day/api";
  const agent =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0";

  // Get the episode embed URLs
  const episodeEmbedGql = `query ($showId: String!, $translationType: VaildTranslationTypeEnumType!, $episodeString: String!) { 
      episode(showId: $showId translationType: $translationType episodeString: $episodeString) { 
        episodeString sourceUrls 
      } 
    }`;

  const variables = {
    showId: animeId,
    translationType: mode,
    episodeString: episodeNumber,
  };

  const response = await fetch(
    `${allanimeApi}?query=${encodeURIComponent(episodeEmbedGql)}&variables=${encodeURIComponent(JSON.stringify(variables))}`,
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

  const responseData = await response.text();

  // Determine provider command based on provider number
  let sedCommand = "";
  let providerName = "";

  switch (providerNumber) {
    case 1:
      sedCommand = "/Default :/p";
      providerName = "wixmp";
      break;
    case 2:
      sedCommand = "/Yt-mp4 :/p";
      providerName = "youtube";
      break;
    case 3:
      sedCommand = "/S-mp4 :/p";
      providerName = "sharepoint";
      break;
    default:
      sedCommand = "/Luf-Mp4 :/p";
      providerName = "hianime";
  }

  // Initialize provider
  const { providerId } = providerInit(providerName, sedCommand, responseData);

  // Get links if provider ID exists
  if (providerId) {
    return getLinks(providerId);
  }

  return "";
}
