import { graphql } from "@/app/gql/gql";

export const SearchAnimeQuery = graphql(`
  query SearchAnime($search: String, $page: Int, $perPage: Int) {
    Page(page: $page, perPage: $perPage) {
      media(search: $search, type: ANIME) {
        id
        title {
          romaji
          english
          native
        }
        description
        coverImage {
          large
          medium
        }
        bannerImage
        averageScore
        meanScore
        episodes
        duration
        status
        format
        genres
        startDate {
          year
          month
          day
        }
        endDate {
          year
          month
          day
        }
        season
        seasonYear
        studios {
          nodes {
            name
          }
        }
        characters {
          nodes {
            name {
              full
            }
          }
        }
        tags {
          name
          description
        }
        siteUrl
      }
      pageInfo {
        total
        currentPage
        hasNextPage
        lastPage
      }
    }
  }
`);
