import { GraphQLClient } from "graphql-request";

// Create a GraphQL client that handles auth
export const createAnilistClient = (accessToken?: string) => {
  return new GraphQLClient(process.env.ANILIST_API_URL!, {
    headers: accessToken
      ? { Authorization: `Bearer ${accessToken}` }
      : undefined,
  });
};

// For server-side usage with consistent user agent
export const createAnilistServerClient = () => {
  return new GraphQLClient(process.env.ANILIST_API_URL!, {
    headers: {
      "User-Agent": "YourAppName (contact@example.com)",
    },
  });
};
