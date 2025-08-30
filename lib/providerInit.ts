/**
 * Initializes provider information and decodes provider IDs
 *
 * @param providerName - The provider name
 * @param sedCommand - The sed command pattern (e.g., "/Default :/p")
 * @param response - The API response containing provider data
 * @returns Object with provider details
 */
export function providerInit(
  providerName: string,
  sedCommand: string,
  response: string,
): { providerName: string; providerId: string } {
  // Extract the pattern from the sed command (e.g., "/Default :/p" -> "Default :")
  const patternMatch = sedCommand.match(/\/(.*)\/p/);
  if (!patternMatch) {
    return { providerName, providerId: "" };
  }

  const pattern = patternMatch[1];

  // Find lines containing the pattern
  const lines = response.split("\n");
  const matchingLines = lines.filter((line) => line.includes(pattern));

  if (matchingLines.length === 0) {
    return { providerName, providerId: "" };
  }

  // Take the first matching line
  const firstMatch = matchingLines[0];

  // Extract the provider ID (part after colon)
  const idMatch = firstMatch.match(/:(.*)/);
  if (!idMatch) {
    return { providerName, providerId: "" };
  }

  let providerId = idMatch[1];

  // Split into 2-character chunks
  const chunks: string[] = [];
  for (let i = 0; i < providerId.length; i += 2) {
    chunks.push(providerId.substring(i, i + 2));
  }

  // Map each chunk to its corresponding character
  const decoded = chunks
    .map((chunk) => {
      switch (chunk) {
        case "79":
          return "A";
        case "7a":
          return "B";
        case "7b":
          return "C";
        case "7c":
          return "D";
        case "7d":
          return "E";
        case "7e":
          return "F";
        case "7f":
          return "G";
        case "70":
          return "H";
        case "71":
          return "I";
        case "72":
          return "J";
        case "73":
          return "K";
        case "74":
          return "L";
        case "75":
          return "M";
        case "76":
          return "N";
        case "77":
          return "O";
        case "68":
          return "P";
        case "69":
          return "Q";
        case "6a":
          return "R";
        case "6b":
          return "S";
        case "6c":
          return "T";
        case "6d":
          return "U";
        case "6e":
          return "V";
        case "6f":
          return "W";
        case "60":
          return "X";
        case "61":
          return "Y";
        case "62":
          return "Z";
        case "59":
          return "a";
        case "5a":
          return "b";
        case "5b":
          return "c";
        case "5c":
          return "d";
        case "5d":
          return "e";
        case "5e":
          return "f";
        case "5f":
          return "g";
        case "50":
          return "h";
        case "51":
          return "i";
        case "52":
          return "j";
        case "53":
          return "k";
        case "54":
          return "l";
        case "55":
          return "m";
        case "56":
          return "n";
        case "57":
          return "o";
        case "48":
          return "p";
        case "49":
          return "q";
        case "4a":
          return "r";
        case "4b":
          return "s";
        case "4c":
          return "t";
        case "4d":
          return "u";
        case "4e":
          return "v";
        case "4f":
          return "w";
        case "40":
          return "x";
        case "41":
          return "y";
        case "42":
          return "z";
        case "08":
          return "0";
        case "09":
          return "1";
        case "0a":
          return "2";
        case "0b":
          return "3";
        case "0c":
          return "4";
        case "0d":
          return "5";
        case "0e":
          return "6";
        case "0f":
          return "7";
        case "00":
          return "8";
        case "01":
          return "9";
        case "15":
          return "-";
        case "16":
          return ".";
        case "67":
          return "_";
        case "46":
          return "~";
        case "02":
          return ":";
        case "17":
          return "/";
        case "07":
          return "?";
        case "1b":
          return "#";
        case "63":
          return "[";
        case "65":
          return "]";
        case "78":
          return "@";
        case "19":
          return "!";
        case "1c":
          return "$";
        case "1e":
          return "&";
        case "10":
          return "(";
        case "11":
          return ")";
        case "12":
          return "*";
        case "13":
          return "+";
        case "14":
          return ",";
        case "03":
          return ";";
        case "05":
          return "=";
        case "1d":
          return "%";
        default:
          return "";
      }
    })
    .join("");

  // Additional processing for specific patterns
  const finalProviderId = decoded.replace(/\/clock/, "/clock.json");

  return { providerName, providerId: finalProviderId };
}
