/**
 * Selects a specific quality stream from available links
 *
 * @param quality - The desired quality (best, worst, or specific resolution)
 * @param links - The available links string
 * @param playerFunction - The player function string
 * @returns Object with selected link and flags
 */
export function selectQuality(
  quality: string,
  links: string,
  playerFunction: string,
): {
  result: string;
  refrFlag?: string;
  subsFlag?: string;
  episode: string;
} {
  // Filter out unwanted links based on player
  let filteredLinks = links;

  if (
    playerFunction.includes("android") ||
    playerFunction.includes("iSH") ||
    playerFunction.includes("vlc")
  ) {
    // Remove m3u8 streams and subtitles for certain players
    filteredLinks = filteredLinks
      .split("\n")
      .filter(
        (line) =>
          !line.includes("cc>") &&
          !line.includes("subtitle >") &&
          !line.includes("m3u8_refr >"),
      )
      .join("\n");
  }

  if (playerFunction.includes("android") || playerFunction.includes("iSH")) {
    // Remove YouTube links for certain players
    filteredLinks = filteredLinks
      .split("\n")
      .filter((line) => !line.includes("Yt >"))
      .join("\n");
  }

  // Select the appropriate link based on quality
  let result = "";
  const linksArray = filteredLinks
    .split("\n")
    .filter((line) => line.trim() !== "");

  switch (quality) {
    case "best":
      result = linksArray[0] || "";
      break;
    case "worst":
      result = linksArray.filter((link) => /^\d{3,4}/.test(link)).pop() || "";
      break;
    default:
      result = linksArray.find((link) => link.includes(quality)) || "";
  }

  // If no result found, default to best
  if (!result && linksArray.length > 0) {
    console.log("Specified quality not found, defaulting to best");
    result = linksArray[0];
  }

  // Extract subtitle and referrer flags
  let refrFlag: string | undefined;
  let subsFlag: string | undefined;
  let episode = result.split(">")[1] || "";

  if (result.includes("cc>")) {
    const subtitle = links
      .split("\n")
      .find((line) => line.startsWith("subtitle >"))
      ?.split(">")[1];
    if (subtitle) {
      subsFlag = `--sub-file=${subtitle}`;
    }

    const m3u8Refr = links
      .split("\n")
      .find((line) => line.startsWith("m3u8_refr >"))
      ?.split(">")[1];
    if (m3u8Refr) {
      refrFlag = `--referrer=${m3u8Refr}`;
    }
  } else if (result.includes("tools.fast4speed.rsvp")) {
    refrFlag = `--referrer=https://allmanga.to`;
  }

  return { result, refrFlag, subsFlag, episode };
}
