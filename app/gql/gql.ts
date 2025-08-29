/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  query GetAnimeList($page: Int, $perPage: Int) {\n    Page(page: $page, perPage: $perPage) {\n      media {\n        id\n        title {\n          romaji\n          english\n        }\n        coverImage {\n          large\n        }\n        averageScore\n        episodes\n        status\n      }\n      pageInfo {\n        total\n        currentPage\n        hasNextPage\n      }\n    }\n  }\n": typeof types.GetAnimeListDocument,
    "\n  query SearchAnime($search: String, $page: Int, $perPage: Int) {\n    Page(page: $page, perPage: $perPage) {\n      media(search: $search, type: ANIME) {\n        id\n        title {\n          romaji\n          english\n          native\n        }\n        description\n        coverImage {\n          large\n          medium\n        }\n        bannerImage\n        averageScore\n        meanScore\n        episodes\n        duration\n        status\n        format\n        genres\n        startDate {\n          year\n          month\n          day\n        }\n        endDate {\n          year\n          month\n          day\n        }\n        season\n        seasonYear\n        studios {\n          nodes {\n            name\n          }\n        }\n        characters {\n          nodes {\n            name {\n              full\n            }\n          }\n        }\n        tags {\n          name\n          description\n        }\n        siteUrl\n      }\n      pageInfo {\n        total\n        currentPage\n        hasNextPage\n        lastPage\n      }\n    }\n  }\n": typeof types.SearchAnimeDocument,
};
const documents: Documents = {
    "\n  query GetAnimeList($page: Int, $perPage: Int) {\n    Page(page: $page, perPage: $perPage) {\n      media {\n        id\n        title {\n          romaji\n          english\n        }\n        coverImage {\n          large\n        }\n        averageScore\n        episodes\n        status\n      }\n      pageInfo {\n        total\n        currentPage\n        hasNextPage\n      }\n    }\n  }\n": types.GetAnimeListDocument,
    "\n  query SearchAnime($search: String, $page: Int, $perPage: Int) {\n    Page(page: $page, perPage: $perPage) {\n      media(search: $search, type: ANIME) {\n        id\n        title {\n          romaji\n          english\n          native\n        }\n        description\n        coverImage {\n          large\n          medium\n        }\n        bannerImage\n        averageScore\n        meanScore\n        episodes\n        duration\n        status\n        format\n        genres\n        startDate {\n          year\n          month\n          day\n        }\n        endDate {\n          year\n          month\n          day\n        }\n        season\n        seasonYear\n        studios {\n          nodes {\n            name\n          }\n        }\n        characters {\n          nodes {\n            name {\n              full\n            }\n          }\n        }\n        tags {\n          name\n          description\n        }\n        siteUrl\n      }\n      pageInfo {\n        total\n        currentPage\n        hasNextPage\n        lastPage\n      }\n    }\n  }\n": types.SearchAnimeDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAnimeList($page: Int, $perPage: Int) {\n    Page(page: $page, perPage: $perPage) {\n      media {\n        id\n        title {\n          romaji\n          english\n        }\n        coverImage {\n          large\n        }\n        averageScore\n        episodes\n        status\n      }\n      pageInfo {\n        total\n        currentPage\n        hasNextPage\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetAnimeList($page: Int, $perPage: Int) {\n    Page(page: $page, perPage: $perPage) {\n      media {\n        id\n        title {\n          romaji\n          english\n        }\n        coverImage {\n          large\n        }\n        averageScore\n        episodes\n        status\n      }\n      pageInfo {\n        total\n        currentPage\n        hasNextPage\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query SearchAnime($search: String, $page: Int, $perPage: Int) {\n    Page(page: $page, perPage: $perPage) {\n      media(search: $search, type: ANIME) {\n        id\n        title {\n          romaji\n          english\n          native\n        }\n        description\n        coverImage {\n          large\n          medium\n        }\n        bannerImage\n        averageScore\n        meanScore\n        episodes\n        duration\n        status\n        format\n        genres\n        startDate {\n          year\n          month\n          day\n        }\n        endDate {\n          year\n          month\n          day\n        }\n        season\n        seasonYear\n        studios {\n          nodes {\n            name\n          }\n        }\n        characters {\n          nodes {\n            name {\n              full\n            }\n          }\n        }\n        tags {\n          name\n          description\n        }\n        siteUrl\n      }\n      pageInfo {\n        total\n        currentPage\n        hasNextPage\n        lastPage\n      }\n    }\n  }\n"): (typeof documents)["\n  query SearchAnime($search: String, $page: Int, $perPage: Int) {\n    Page(page: $page, perPage: $perPage) {\n      media(search: $search, type: ANIME) {\n        id\n        title {\n          romaji\n          english\n          native\n        }\n        description\n        coverImage {\n          large\n          medium\n        }\n        bannerImage\n        averageScore\n        meanScore\n        episodes\n        duration\n        status\n        format\n        genres\n        startDate {\n          year\n          month\n          day\n        }\n        endDate {\n          year\n          month\n          day\n        }\n        season\n        seasonYear\n        studios {\n          nodes {\n            name\n          }\n        }\n        characters {\n          nodes {\n            name {\n              full\n            }\n          }\n        }\n        tags {\n          name\n          description\n        }\n        siteUrl\n      }\n      pageInfo {\n        total\n        currentPage\n        hasNextPage\n        lastPage\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;