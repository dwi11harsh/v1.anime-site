/**
 * Handles downloading episodes instead of streaming
 *
 * @param url - The video URL to download
 * @param title - The title for the downloaded file
 * @param subtitleUrl - Optional subtitle URL
 * @param m3u8Refr - Optional referrer for m3u8 streams
 * @returns Promise<void>
 */
export async function download(
  url: string,
  title: string,
  subtitleUrl?: string,
  m3u8Refr?: string,
): Promise<void> {
  try {
    // Create a clean filename
    const cleanTitle = title
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "_")
      .toLowerCase();

    // Handle subtitle download if available
    if (subtitleUrl) {
      const subtitleResponse = await fetch(subtitleUrl);
      if (subtitleResponse.ok) {
        const subtitleBlob = await subtitleResponse.blob();
        // In a browser, you'd handle this differently
        console.log(`Downloaded subtitle for ${title}`);
      }
    }

    // Handle m3u8 streams
    if (url.includes("master.m3u8") || url.includes("cc>")) {
      if (typeof window !== "undefined") {
        // In browser, we can't use ffmpeg directly
        // Instead, provide a direct download link
        window.location.href = url;
      } else {
        // Server-side would use ffmpeg or similar
        console.log(`Downloading m3u8 stream: ${url}`);
        // Actual implementation would depend on server environment
      }
    }
    // Direct MP4 download
    else {
      const downloadResponse = await fetch(url, {
        headers: {
          Referer: "https://allmanga.to",
        },
      });

      if (!downloadResponse.ok) {
        throw new Error(
          `Download failed with status ${downloadResponse.status}`,
        );
      }

      // In browser, create a download link
      if (typeof window !== "undefined") {
        const blob = await downloadResponse.blob();
        const downloadUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = downloadUrl;
        a.download = `${cleanTitle}.mp4`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(downloadUrl);
      } else {
        // Server-side implementation would save the file
        console.log(`Downloading direct MP4: ${url}`);
        // Actual implementation would depend on server environment
      }
    }
  } catch (error) {
    console.error("Error in download:", error);
    throw error;
  }
}
