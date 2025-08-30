import { generateLink } from "./generateLink";
import { selectQuality } from "./selectQuality";

/**
 * Gets the episode URL for a specific episode
 *
 * @param animeId - The anime ID
 * @param episodeNumber - The episode number
 * @param mode - The mode (sub/dub)
 * @param quality - The desired quality
 * @param playerFunction - The player function string
 * @returns Object with episode URL and related information
 */
export async function getEpisodeUrl(
  animeId: string,
  episodeNumber: string,
  mode: "sub" | "dub",
  quality: string,
  playerFunction: string = "mpv",
): Promise<{
  episode: string;
  refrFlag?: string;
  subsFlag?: string;
  links: string;
}> {
  const allanimeApi = "https://api.allanime.day/api";

  try {
    // Generate links from all providers
    const providers = [1, 2, 3, 4];
    const linkPromises = providers.map((provider) =>
      generateLink(provider, animeId, episodeNumber, mode),
    );

    const providerLinks = await Promise.all(linkPromises);
    const links = providerLinks
      .filter((link) => link.trim() !== "")
      .join("\n")
      .split("\n")
      .filter((link) => link.trim() !== "")
      .sort((a, b) => {
        const aRes = parseInt(a.split(" >")[0] || "0");
        const bRes = parseInt(b.split(" >")[0] || "0");
        return bRes - aRes;
      })
      .join("\n");

    // Select quality
    const { episode, refrFlag, subsFlag } = selectQuality(
      quality,
      links,
      playerFunction,
    );

    if (!episode) {
      throw new Error("Episode not found or no valid sources available");
    }

    return { episode, refrFlag, subsFlag, links };
  } catch (error) {
    console.error("Error in getEpisodeUrl:", error);
    throw error;
  }
}
