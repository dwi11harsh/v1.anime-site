import { gql } from "@apollo/client";
import { GetAnimeListQueryVariables } from "./gql/graphql";

// GraphQL query for getting anime data
const GET_ANIME_LIST = gql`
  query GetAnimeList($page: Int, $perPage: Int) {
    Page(page: $page, perPage: $perPage) {
      media {
        id
        title {
          romaji
          english
        }
        coverImage {
          large
        }
        averageScore
        episodes
        status
      }
      pageInfo {
        total
        currentPage
        hasNextPage
      }
    }
  }
`;

export default function Home() {
  // Example of how to use the generated types
  const variables: GetAnimeListQueryVariables = {
    page: 1,
    perPage: 10,
  };

  return (
    <div>
      <main>
        <h1>Anime Site</h1>
        <p>GraphQL query defined for codegen</p>
        <p>Generated types are available in ./gql/graphql.ts</p>
        <div>
          <h2>Example Query Variables:</h2>
          <pre>{JSON.stringify(variables, null, 2)}</pre>
        </div>
      </main>
    </div>
  );
}
