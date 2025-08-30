/**
 * Plays a single episode using the configured player
 *
 * @param episodeUrl - The episode URL
 * @param title - The anime title
 * @param episodeNumber - The episode number
 * @param refrFlag - Optional referrer flag
 * @param subsFlag - Optional subtitles flag
 * @param player - The player to use (default: 'video' for browser)
 * @returns Promise<void>
 */
export async function playEpisode(
  episodeUrl: string,
  title: string,
  episodeNumber: string,
  refrFlag?: string,
  subsFlag?: string,
  player: "video" | "mpv" | "vlc" = "video",
): Promise<void> {
  try {
    // In browser, we'll use the HTML5 video element
    if (player === "video" && typeof window !== "undefined") {
      // Create or get the video container
      let videoContainer = document.getElementById("anime-player-container");
      if (!videoContainer) {
        videoContainer = document.createElement("div");
        videoContainer.id = "anime-player-container";
        videoContainer.style.position = "fixed";
        videoContainer.style.top = "0";
        videoContainer.style.left = "0";
        videoContainer.style.width = "100%";
        videoContainer.style.height = "100%";
        videoContainer.style.backgroundColor = "#000";
        videoContainer.style.zIndex = "1000";
        videoContainer.style.display = "flex";
        videoContainer.style.flexDirection = "column";

        // Create close button
        const closeButton = document.createElement("button");
        closeButton.textContent = "Close";
        closeButton.style.position = "absolute";
        closeButton.style.top = "10px";
        closeButton.style.right = "10px";
        closeButton.style.zIndex = "1001";
        closeButton.style.padding = "5px 10px";
        closeButton.style.backgroundColor = "#333";
        closeButton.style.color = "#fff";
        closeButton.style.border = "none";
        closeButton.style.borderRadius = "4px";
        closeButton.style.cursor = "pointer";

        closeButton.addEventListener("click", () => {
          document.body.removeChild(videoContainer!);
        });

        videoContainer.appendChild(closeButton);
        document.body.appendChild(videoContainer);
      }

      // Create or get the video element
      let video = document.getElementById(
        "anime-player",
      ) as HTMLVideoElement | null;
      if (!video) {
        video = document.createElement("video");
        video.id = "anime-player";
        video.style.flex = "1";
        video.controls = true;
        video.autoplay = true;

        // Add title display
        const titleDiv = document.createElement("div");
        titleDiv.id = "anime-player-title";
        titleDiv.textContent = `${title} - Episode ${episodeNumber}`;
        titleDiv.style.color = "#fff";
        titleDiv.style.padding = "10px";
        titleDiv.style.backgroundColor = "rgba(0,0,0,0.5)";
        titleDiv.style.textAlign = "center";

        videoContainer.appendChild(titleDiv);
        videoContainer.appendChild(video);
      }

      // Set up the video source
      video.src = episodeUrl;
      video.load();

      // Focus the video element
      video.focus();
    }
    // For other players (would be handled server-side)
    else {
      console.log(`Playing episode with ${player}: ${episodeUrl}`);
      // Server-side implementation would depend on the environment
    }
  } catch (error) {
    console.error("Error in playEpisode:", error);
    throw error;
  }
}
