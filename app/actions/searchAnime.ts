"use server";

import {
  SearchAnimeDocument,
  SearchAnimeQueryVariables,
} from "@/app/gql/graphql";
import { createAnilistClient } from "@/lib/anilist/client";

export const searchAnimeAction = async (
  searchTerm: string,
  //   page: number,
  //   perPage: number,
) => {
  try {
    const client = createAnilistClient();

    // prepare variables for query
    const variables: SearchAnimeQueryVariables = {
      search: searchTerm,
      page: 1,
      perPage: 10,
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
