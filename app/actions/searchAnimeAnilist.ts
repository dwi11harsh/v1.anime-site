"use server";

import {
  SearchAnimeDocument,
  SearchAnimeQueryVariables,
} from "@/app/gql/graphql";
import { createAnilistClient } from "@/lib/anilist/client";

export const searchAnimeAction = async (
  searchTerm: string,
  page: number = 1,
  perPage: number = 20,
) => {
  try {
    const client = createAnilistClient();

    // prepare variables for query
    const variables: SearchAnimeQueryVariables = {
      search: searchTerm,
      page,
      perPage,
    };

    // execute query
    const data = await client.request(SearchAnimeDocument, variables);

    return {
      success: true,
      data: data.Page,
    };
  } catch (error) {
    console.log("Error searching anime:", searchTerm);
    console.log("Error:", error);
  }
};
