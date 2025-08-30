"use client";

// components/AnimePlayer.tsx
import { episodesList } from "@/lib/episodeList";
import { getEpisodeUrl } from "@/lib/getEpisodeUrl";
import { playEpisode } from "@/lib/playEpisode";
import { searchAnime } from "@/lib/searchAnime";
import { useEffect, useRef, useState } from "react";

export default function AnimePlayer() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<
    Array<{ id: string; title: string; episodeCount: string }>
  >([]);
  const [selectedAnime, setSelectedAnime] = useState<{
    id: string;
    title: string;
  } | null>(null);
  const [episodes, setEpisodes] = useState<string[]>([]);
  const [selectedEpisode, setSelectedEpisode] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<"sub" | "dub">("sub");
  const [quality, setQuality] = useState<string>("best");
  const [player, setPlayer] = useState<"video" | "mpv" | "vlc">("video");
  const [currentUrl, setCurrentUrl] = useState<string>("");
  const videoRef = useRef<HTMLVideoElement>(null);

  // Search for anime
  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    try {
      setLoading(true);
      setError(null);

      const results = await searchAnime(searchQuery);

      // Parse the results into a more structured format
      const parsedResults = results.map((result) => {
        const [id, rest] = result.split("\t");
        const match = rest.match(/(.+) \((\d+) episodes\)/);
        return {
          id,
          title: match ? match[1] : rest,
          episodeCount: match ? match[2] : "0",
        };
      });

      setSearchResults(parsedResults);
      setSelectedAnime(null);
      setEpisodes([]);
    } catch (err) {
      setError("Failed to search anime. Please try again.");
      console.error("Search error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Handle selecting an anime
  const handleAnimeSelect = async (anime: { id: string; title: string }) => {
    try {
      setLoading(true);
      setError(null);

      setSelectedAnime(anime);
      setSearchResults([]);
      setSearchQuery(anime.title);

      // Get episodes for the selected anime
      const epList = await episodesList(anime.id, mode);
      setEpisodes(epList);

      if (epList.length > 0) {
        setSelectedEpisode(epList[0]);
      }
    } catch (err) {
      setError("Failed to load episodes. Please try again.");
      console.error("Episodes error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Handle playing an episode
  const handlePlay = async () => {
    if (!selectedAnime || !selectedEpisode) return;

    try {
      setLoading(true);
      setError(null);

      const { episode, refrFlag, subsFlag } = await getEpisodeUrl(
        selectedAnime.id,
        selectedEpisode,
        mode,
        quality,
      );

      setCurrentUrl(episode);

      // Play the episode
      await playEpisode(
        episode,
        selectedAnime.title,
        selectedEpisode,
        refrFlag,
        subsFlag,
        player,
      );

      setLoading(false);
    } catch (err) {
      setError(
        "Failed to play episode. Please try another quality or episode.",
      );
      console.error("Playback error:", err);
      setLoading(false);
    }
  };

  // Handle episode selection
  const handleEpisodeSelect = (episode: string) => {
    setSelectedEpisode(episode);
    // Automatically play when episode is selected
    handlePlay();
  };

  // Handle search form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      handleSearch();
    }
  };

  // Effect to play when currentUrl changes
  useEffect(() => {
    if (currentUrl && videoRef.current) {
      videoRef.current.src = currentUrl;
      videoRef.current.load();
      videoRef.current.play().catch((err) => {
        console.error("Video playback error:", err);
        setError(
          "Failed to play video. This might be due to CORS restrictions or an invalid URL.",
        );
      });
    }
  }, [currentUrl]);

  return (
    <div
      className="anime-player-container"
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Anime Player
      </h1>

      {/* Search Section */}
      <div style={{ marginBottom: "20px" }}>
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px" }}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for anime..."
            style={{
              flex: 1,
              padding: "10px",
              fontSize: "16px",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "10px 20px",
              backgroundColor: "#4a6cf7",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {/* Mode Toggle */}
        <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
          <button
            onClick={() => setMode("sub")}
            style={{
              padding: "5px 10px",
              backgroundColor: mode === "sub" ? "#4a6cf7" : "#e0e0e0",
              color: mode === "sub" ? "white" : "black",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Sub
          </button>
          <button
            onClick={() => setMode("dub")}
            style={{
              padding: "5px 10px",
              backgroundColor: mode === "dub" ? "#4a6cf7" : "#e0e0e0",
              color: mode === "dub" ? "white" : "black",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Dub
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div
          style={{
            color: "#d32f2f",
            backgroundColor: "#ffebee",
            padding: "10px",
            borderRadius: "4px",
            marginBottom: "20px",
          }}
        >
          {error}
        </div>
      )}

      {/* Search Results */}
      {searchResults.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2>Search Results:</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
              gap: "15px",
            }}
          >
            {searchResults.map((anime) => (
              <div
                key={anime.id}
                onClick={() =>
                  handleAnimeSelect({ id: anime.id, title: anime.title })
                }
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  padding: "15px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  backgroundColor: "#f9f9f9",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.boxShadow =
                    "0 4px 8px rgba(0,0,0,0.1)")
                }
                onMouseOut={(e) => (e.currentTarget.style.boxShadow = "none")}
              >
                <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>
                  {anime.title}
                </h3>
                <p style={{ margin: 0, color: "#666" }}>
                  {anime.episodeCount} episodes
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Episode List */}
      {selectedAnime && episodes.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ marginBottom: "10px" }}>
            Episodes for: {selectedAnime.title}
          </h2>

          <div
            style={{
              display: "flex",
              gap: "10px",
              marginBottom: "15px",
              flexWrap: "wrap",
            }}
          >
            <select
              value={quality}
              onChange={(e) => setQuality(e.target.value)}
              style={{
                padding: "8px",
                border: "1px solid #ccc",
                borderRadius: "4px",
              }}
            >
              <option value="best">Best Quality</option>
              <option value="worst">Worst Quality</option>
              <option value="720">720p</option>
              <option value="1080">1080p</option>
            </select>

            <select
              value={player}
              onChange={(e) =>
                setPlayer(e.target.value as "video" | "mpv" | "vlc")
              }
              style={{
                padding: "8px",
                border: "1px solid #ccc",
                borderRadius: "4px",
              }}
            >
              <option value="video">Browser Player</option>
              {/* Add other players if needed */}
            </select>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(80px, 1fr))",
              gap: "10px",
            }}
          >
            {episodes.map((episode) => (
              <div
                key={episode}
                onClick={() => handleEpisodeSelect(episode)}
                style={{
                  padding: "10px",
                  textAlign: "center",
                  backgroundColor:
                    selectedEpisode === episode ? "#4a6cf7" : "#f0f0f0",
                  color: selectedEpisode === episode ? "white" : "#333",
                  borderRadius: "4px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                Ep {episode}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Video Player */}
      {currentUrl && (
        <div
          style={{
            marginTop: "20px",
            width: "100%",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "10px",
            }}
          >
            <h2 style={{ margin: 0 }}>
              {selectedAnime && selectedEpisode
                ? `${selectedAnime.title} - Episode ${selectedEpisode}`
                : "Now Playing"}
            </h2>
            <button
              onClick={handlePlay}
              style={{
                padding: "8px 16px",
                backgroundColor: "#4a6cf7",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Replay
            </button>
          </div>

          <div
            style={{
              width: "100%",
              aspectRatio: "16/9",
              backgroundColor: "#000",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <video
              ref={videoRef}
              controls
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
              }}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}

      {/* Loading Indicator */}
      {loading && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                border: "4px solid #f3f3f3",
                borderTop: "4px solid #4a6cf7",
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                animation: "spin 1s linear infinite",
                margin: "0 auto 10px",
              }}
            ></div>
            <p>Loading...</p>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
