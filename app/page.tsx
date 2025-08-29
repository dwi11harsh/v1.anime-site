"use client";

import { SearchAnimeQuery } from "@/app/gql/graphql";
import { useState } from "react";
import { searchAnimeAction } from "./actions/searchAnime";

const Home = () => {
  return (
    <div>
      <main>
        <h1>Anime Site</h1>
      </main>
    </div>
  );
};

export default function AnimeSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<SearchAnimeQuery["Page"] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await searchAnimeAction(searchTerm);

      if (response?.success) {
        setResults(response?.data);
      } else {
        setError("Search failed");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="mb-6">
        <h1 className="mb-4 text-3xl font-bold">Search Anime</h1>
        <div className="flex gap-2">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Enter anime name..."
            className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
          />
          <button
            onClick={handleSearch}
            disabled={loading}
            className="rounded-lg bg-blue-500 px-6 py-2 text-white hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 rounded border border-red-400 bg-red-100 p-4 text-red-700">
          {error}
        </div>
      )}

      {results && (
        <div>
          <h2 className="mb-4 text-xl font-semibold">
            Results ({results.pageInfo?.total || 0} found)
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {results.media?.map((anime) => (
              <div
                key={anime?.id}
                className="overflow-hidden rounded-lg border shadow-lg"
              >
                {anime?.coverImage?.large && (
                  <img
                    src={anime.coverImage.large}
                    alt={
                      anime.title?.english ||
                      anime.title?.romaji ||
                      "Anime cover"
                    }
                    className="h-48 w-full object-cover"
                  />
                )}
                <div className="p-4">
                  <h3 className="mb-2 text-lg font-semibold">
                    {anime?.title?.english || anime?.title?.romaji}
                  </h3>
                  {anime?.title?.english &&
                    anime?.title?.romaji &&
                    anime.title.english !== anime.title.romaji && (
                      <p className="mb-2 text-sm text-gray-600">
                        {anime.title.romaji}
                      </p>
                    )}
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>
                      Score:{" "}
                      {anime?.averageScore
                        ? `${anime.averageScore / 10}/10`
                        : "N/A"}
                    </span>
                    <span>{anime?.episodes || "?"} episodes</span>
                  </div>
                  {anime?.genres && anime.genres.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {anime.genres.slice(0, 3).map((genre) => (
                        <span
                          key={genre}
                          className="rounded bg-gray-200 px-2 py-1 text-xs text-gray-700"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
