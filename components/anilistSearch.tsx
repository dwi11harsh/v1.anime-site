"use client";

import { searchAnimeAction } from "@/app/actions/searchAnimeAnilist";
import { SearchAnimeQuery } from "@/app/gql/graphql";
import { useEffect, useState } from "react";

interface EpisodeModalProps {
  animeId: number;
  isOpen: boolean;
  onClose: () => void;
}

export const AnimeSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<SearchAnimeQuery["Page"] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedAnimeId, setSelectedAnimeId] = useState<number | null>(null);
  const [showEpisodeModal, setShowEpisodeModal] = useState(false);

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

  const handleAnimeClick = (animeId: number) => {
    setSelectedAnimeId(animeId);
    setShowEpisodeModal(true);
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
                className="cursor-pointer overflow-hidden rounded-lg border shadow-lg transition-shadow duration-200 hover:shadow-xl"
                onClick={() => handleAnimeClick(anime?.id!)}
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

      {/* Episode Modal */}
      {showEpisodeModal && selectedAnimeId && (
        <EpisodeModal
          animeId={selectedAnimeId}
          isOpen={showEpisodeModal}
          onClose={() => {
            setShowEpisodeModal(false);
            setSelectedAnimeId(null);
          }}
        />
      )}
    </div>
  );
};

const EpisodeModal = ({ animeId, isOpen, onClose }: EpisodeModalProps) => {
  const [episodeData, setEpisodeData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && animeId) {
      fetchEpisodeData();
    }
  }, [animeId, isOpen]);

  const fetchEpisodeData = async () => {
    console.error("cannot play this episode");
  };

  if (!isOpen) return null;

  return (
    <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black">
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg bg-white p-6 shadow-xl">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between border-b pb-4">
          <h2 className="text-2xl font-bold">
            {episodeData?.title?.english ||
              episodeData?.title?.romaji ||
              "Episodes"}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-8">
            <div className="text-lg">Loading episodes...</div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="rounded border border-red-400 bg-red-100 p-4 text-red-700">
            {error}
          </div>
        )}

        {/* Episode Content */}
        {!loading && !error && episodeData && (
          <div className="space-y-6">
            {/* Streaming Episodes */}
            {episodeData.streamingEpisodes &&
              episodeData.streamingEpisodes.length > 0 && (
                <div>
                  <h3 className="mb-3 text-lg font-semibold">
                    Available Episodes
                  </h3>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {episodeData.streamingEpisodes.map(
                      (episode: any, index: number) => (
                        <div
                          key={index}
                          className="overflow-hidden rounded-lg border shadow-md"
                        >
                          {episode.thumbnail && (
                            <img
                              src={episode.thumbnail}
                              alt={episode.title}
                              className="h-32 w-full object-cover"
                            />
                          )}
                          <div className="p-3">
                            <h4 className="mb-2 font-medium">
                              {episode.title}
                            </h4>
                            <a
                              href={episode.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block rounded bg-blue-500 px-3 py-1 text-sm text-white hover:bg-blue-600"
                            >
                              Watch on {episode.site}
                            </a>
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              )}

            {/* External Links (Legal Streaming) */}
            {episodeData.externalLinks &&
              episodeData.externalLinks.length > 0 && (
                <div>
                  <h3 className="mb-3 text-lg font-semibold">
                    Legal Streaming Options
                  </h3>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {episodeData.externalLinks.map((link: any) => (
                      <div key={link.id} className="rounded-lg border p-3">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{link.site}</span>
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded bg-green-500 px-3 py-1 text-sm text-white hover:bg-green-600"
                          >
                            Visit
                          </a>
                        </div>
                        {link.type && (
                          <p className="mt-1 text-sm text-gray-600">
                            Type: {link.type}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {/* No Episodes Available */}
            {(!episodeData.streamingEpisodes ||
              episodeData.streamingEpisodes.length === 0) &&
              (!episodeData.externalLinks ||
                episodeData.externalLinks.length === 0) && (
                <div className="py-8 text-center">
                  <p className="text-gray-600">
                    No episodes available for this anime.
                  </p>
                  <p className="mt-2 text-sm text-gray-500">
                    Try checking legal streaming services for this title.
                  </p>
                </div>
              )}
          </div>
        )}
      </div>
    </div>
  );
};
