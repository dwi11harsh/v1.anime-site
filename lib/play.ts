import { getEpisodeUrl } from "./getEpisodeUrl";
import { playEpisode } from "./playEpisode";

/**
 * Handles playing single episodes or ranges of episodes sequentially
 *
 * @param animeId - The anime ID
 * @param title - The anime title
 * @param episodeNumbers - Episode number(s) to play
 * @param mode - The mode (sub/dub)
 * @param quality - The desired quality
 * @param player - The player to use
 * @returns Promise<void>
 */
export async function play(
  animeId: string,
  title: string,
  episodeNumbers: string | string[],
  mode: "sub" | "dub" = "sub",
  quality: string = "best",
  player: "video" | "mpv" | "vlc" = "video",
): Promise<void> {
  try {
    // Convert single episode to array
    const episodes = Array.isArray(episodeNumbers)
      ? episodeNumbers
      : [episodeNumbers];

    // If it's a range (e.g., "5-10"), expand it
    if (episodes.length === 1 && episodes[0].includes("-")) {
      const [start, end] = episodes[0].split("-").map(Number);
      const expandedEpisodes: string[] = [];

      for (let i = start; i <= end; i++) {
        expandedEpisodes.push(i.toString());
      }

      return play(animeId, title, expandedEpisodes, mode, quality, player);
    }

    // Process each episode
    for (const epNo of episodes) {
      console.log(`Playing episode ${epNo} of ${title}...`);

      // Get episode URL
      const { episode, refrFlag, subsFlag } = await getEpisodeUrl(
        animeId,
        epNo,
        mode,
        quality,
      );

      // Play the episode
      await playEpisode(episode, title, epNo, refrFlag, subsFlag, player);

      // If playing multiple episodes, wait for user to finish
      if (
        episodes.length > 1 &&
        player === "video" &&
        typeof window !== "undefined"
      ) {
        await new Promise<void>((resolve) => {
          const video = document.getElementById(
            "anime-player",
          ) as HTMLVideoElement;
          if (video) {
            const onEnded = () => {
              video.removeEventListener("ended", onEnded);
              resolve();
            };
            video.addEventListener("ended", onEnded);
          } else {
            // If video element isn't available, wait a bit
            setTimeout(resolve, 1000);
          }
        });
      }
    }
  } catch (error) {
    console.error("Error in play:", error);
    throw error;
  }
}
