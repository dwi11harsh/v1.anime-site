/**
 * Extracts video links from API response
 *
 * @param providerId - The provider ID to fetch links for
 * @returns Promise<string> - Formatted links string
 */
export async function getLinks(providerId: string): Promise<string> {
  const allanimeRefr = "https://allmanga.to";
  const allanimeBase = "allanime.day";
  const agent =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0";

  try {
    const response = await fetch(`https://${allanimeBase}${providerId}`, {
      headers: {
        "User-Agent": agent,
        Referer: allanimeRefr,
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    let responseText = await response.text();

    // Process response to extract links
    responseText = responseText.replace(/},{/g, "\n");

    // Extract links with resolution
    let episodeLink = "";
    const linkRegex = /"link":"([^"]*)".*"resolutionStr":"([^"]*)"/g;
    let match;
    while ((match = linkRegex.exec(responseText)) !== null) {
      episodeLink += `${match[2]} >${match[1]}\n`;
    }

    // Extract m3u8 URLs
    const m3u8Regex = /"hls","url":"([^"]*)".*"hardsub_lang":"en-US"/g;
    while ((match = m3u8Regex.exec(responseText)) !== null) {
      episodeLink += `${match[1]}\n`;
    }

    episodeLink = episodeLink.trim();

    // Case 1: WixMP links
    if (episodeLink.includes("repackager.wixmp.com")) {
      const extractLink =
        episodeLink
          .split(">")[1]
          ?.replace(/repackager\.wixmp\.com\//, "")
          .replace(/\.urlset.*/, "") || "";

      const resolutions: string[] = [];
      const resolutionRegex = /\/([^/]*),\/mp4/g;
      while ((match = resolutionRegex.exec(episodeLink)) !== null) {
        match[1].split(",").forEach((res) => resolutions.push(res));
      }

      return resolutions
        .map((j) => `${j} >${extractLink.replace(/,[^/]*$/, j)}`)
        .sort((a, b) => {
          const aRes = parseInt(a.split(" >")[0]);
          const bRes = parseInt(b.split(" >")[0]);
          return bRes - aRes;
        })
        .join("\n");
    }
    // Case 2: m3u8 master playlist
    else if (episodeLink.includes("master.m3u8")) {
      const m3u8Refr = responseText.match(/"Referer":"([^"]*)"/)?.[1] || "";
      const extractLink = episodeLink.split("\n")[0] || "";
      const relativeLink = extractLink.substring(
        0,
        extractLink.lastIndexOf("/") + 1,
      );

      const m3u8Response = await fetch(extractLink, {
        headers: {
          "User-Agent": agent,
          Referer: m3u8Refr,
        },
      });

      const m3u8Text = await m3u8Response.text();

      if (m3u8Text.includes("#EXTM3U")) {
        const streams: string[] = [];
        const lines = m3u8Text.split("\n");

        for (let i = 0; i < lines.length; i++) {
          if (lines[i].startsWith("#EXT-X-STREAM")) {
            const resolutionMatch = lines[i].match(/RESOLUTION=(\d+)x\d+/);
            const resolution = resolutionMatch ? resolutionMatch[1] : "unknown";

            if (i + 1 < lines.length && !lines[i + 1].startsWith("#")) {
              streams.push(`${resolution}p cc>${relativeLink}${lines[i + 1]}`);
            }
          }
        }

        // Extract subtitles if available
        const subtitleMatch = responseText.match(
          /"subtitles":\[\{"lang":"en","label":"English","default":"default","src":"([^"]*)"/,
        );
        if (subtitleMatch) {
          streams.push(`subtitle >${subtitleMatch[1]}`);
        }

        return streams
          .sort((a, b) => {
            const aRes = parseInt(a.split("p")[0]);
            const bRes = parseInt(b.split("p")[0]);
            return bRes - aRes;
          })
          .join("\n");
      }
    }

    // Case 3: Direct links
    return episodeLink;
  } catch (error) {
    console.error("Error in getLinks:", error);
    throw error;
  }
}
