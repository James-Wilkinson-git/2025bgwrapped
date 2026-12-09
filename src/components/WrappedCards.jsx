import React, { useState, useEffect, useRef } from "react";
import { toPng } from "html-to-image";
import "./WrappedCards.css";
import StatsCard from "./cards/StatsCard";
import MostPlayedCard from "./cards/MostPlayedCard";
import MechanicsCard from "./cards/MechanicsCard";
import CategoriesCard from "./cards/CategoriesCard";
import PublishersCard from "./cards/PublishersCard";
import DesignersCard from "./cards/DesignersCard";
import ArtistsCard from "./cards/ArtistsCard";
import CommunityCard from "./cards/CommunityCard";
import SocialCard from "./cards/SocialCard";
import SharePoster, {
  SHARE_POSTER_HEIGHT,
  SHARE_POSTER_WIDTH,
} from "./cards/SharePoster";

function WrappedCards({ username, data }) {
  const [currentCard, setCurrentCard] = useState(0);
  const [uiVisible, setUiVisible] = useState(true);
  const [communityGames, setCommunityGames] = useState([]);
  const [shareFeedback, setShareFeedback] = useState("");
  const [shareInProgress, setShareInProgress] = useState(false);
  const touchStart = useRef(null);
  const sharePosterRef = useRef(null);

  // Fetch community popular games
  useEffect(() => {
    const fetchCommunityGames = async () => {
      try {
        const response = await fetch(
          "https://bgg-app-backend-1.onrender.com/api/analytics/popular-games"
        );
        if (!response.ok) {
          throw new Error(`Community games request failed (${response.status})`);
        }
        const result = await response.json();
        if (!Array.isArray(result.popularGames)) {
          throw new Error("Community games response did not contain a ranked list");
        }
        setCommunityGames(result.popularGames);
      } catch (error) {
        console.error("Failed to fetch community games:", error);
      }
    };
    fetchCommunityGames();
  }, []);

  const cards = [
    { id: "stats", component: StatsCard, props: { stats: data.stats } },
    {
      id: "most-played",
      component: MostPlayedCard,
      props: { games: data.mostPlayed.mostPlayed },
    },
    {
      id: "mechanics",
      component: MechanicsCard,
      props: { mechanics: data.mostPlayed.topMechanics },
    },
    {
      id: "categories",
      component: CategoriesCard,
      props: { categories: data.mostPlayed.topCategories },
    },
    {
      id: "publishers",
      component: PublishersCard,
      props: { publishers: data.mostPlayed.topPublishers || [] },
    },
    {
      id: "designers",
      component: DesignersCard,
      props: { designers: data.mostPlayed.topDesigners || [] },
    },
    {
      id: "artists",
      component: ArtistsCard,
      props: { artists: data.mostPlayed.topArtists || [] },
    },
    ...(communityGames.length > 0
      ? [
          {
            id: "community",
            component: CommunityCard,
            props: { rankedGames: communityGames },
          },
        ]
      : []),
    {
      id: "share",
      component: SharePoster,
      props: {
        posterRef: sharePosterRef,
        totalPlays: data.stats.totalPlays,
        uniqueGames: data.stats.uniqueGames,
        games: data.mostPlayed.mostPlayed || [],
        designers: data.mostPlayed.topDesigners || [],
        artists: data.mostPlayed.topArtists || [],
        mechanics: data.mostPlayed.topMechanics || [],
      },
    },
    {
      id: "social",
      component: SocialCard,
      props: {},
    },
  ];
  const shareCardIndex = cards.findIndex((card) => card.id === "share");

  const handleToggleUI = () => {
    setUiVisible(!uiVisible);
  };

  const handleShare = async () => {
    setShareInProgress(true);
    setShareFeedback("Creating image...");

    let imageBlob;
    let imageFile;
    let copied = false;
    let shared = false;
    let clipboardError;

    try {
      const poster = sharePosterRef.current;
      if (!poster) {
        throw new Error("The share card isn't ready yet.");
      }
      const app = poster.closest(".app");
      if (!app) {
        throw new Error("The app background isn't available for export.");
      }
      const appBackground = getComputedStyle(app).background;
      const exportScale = 2;
      const exportContainer = document.createElement("div");
      exportContainer.className = "share-poster-export-container";
      exportContainer.style.width = `${SHARE_POSTER_WIDTH / exportScale}px`;
      exportContainer.style.height = `${SHARE_POSTER_HEIGHT / exportScale}px`;
      const exportPoster = poster.cloneNode(true);
      exportPoster.classList.add("share-poster-export");
      exportContainer.appendChild(exportPoster);
      document.body.appendChild(exportContainer);
      let imageUrl;
      try {
        imageUrl = await toPng(exportPoster, {
          width: SHARE_POSTER_WIDTH / exportScale,
          height: SHARE_POSTER_HEIGHT / exportScale,
          pixelRatio: exportScale,
          fontEmbedCSS: "",
          style: { background: appBackground },
        });
      } finally {
        exportContainer.remove();
      }
      imageBlob = await (await fetch(imageUrl)).blob();

      const safeUsername =
        username.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "player";
      imageFile = new File([imageBlob], `${safeUsername}-2026-bg-wrapped.png`, {
        type: imageBlob.type,
      });

      if (
        navigator.clipboard?.write &&
        typeof ClipboardItem !== "undefined"
      ) {
        try {
          await navigator.clipboard.write([
            new ClipboardItem({ [imageBlob.type]: imageBlob }),
          ]);
          copied = true;
        } catch (error) {
          clipboardError = error;
          console.error("Failed to copy the BG Wrapped image:", error);
        }
      } else {
        clipboardError = new Error("Image clipboard access is unavailable.");
      }

      if (navigator.share) {
        const shareData = { files: [imageFile], title: "My BG Wrapped" };
        const supportsFileSharing =
          typeof navigator.canShare !== "function" ||
          navigator.canShare(shareData);

        if (supportsFileSharing) {
          await navigator.share(shareData);
        } else {
          await navigator.share({
            title: "My BG Wrapped",
            text: "Check out my BG Wrapped!",
            url: window.location.href,
          });
        }
        shared = true;
      }

      if (!copied && !shared) {
        throw clipboardError || new Error("Image sharing is unavailable.");
      }

      setShareFeedback(
        copied && shared
          ? "Copied & shared"
          : copied
            ? "Image copied"
            : "Image shared"
      );
      window.setTimeout(() => setShareFeedback(""), 3000);
    } catch (error) {
      if (error.name === "AbortError" && copied) {
        setShareFeedback("Image copied");
        window.setTimeout(() => setShareFeedback(""), 3000);
      } else {
        console.error("Failed to share the BG Wrapped image:", error);
        setShareFeedback(
          copied ? "Image copied; sharing failed" : "Unable to share image"
        );
        window.setTimeout(() => setShareFeedback(""), 3000);
      }
    } finally {
      setShareInProgress(false);
    }
  };

  const handleNext = () => {
    setCurrentCard((prev) => (prev < cards.length - 1 ? prev + 1 : prev));
  };

  const handlePrev = () => {
    setCurrentCard((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const handleTouchStart = (event) => {
    if (event.target.closest("button, a, input")) return;
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return;

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;
    touchStart.current = null;

    if (Math.abs(deltaX) < 56 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) {
      return;
    }

    if (deltaX < 0) handleNext();
    else handlePrev();
  };

  const CurrentCardComponent = cards[currentCard].component;
  const totalCards = cards.length;

  return (
    <div className={`wrapped-container ${uiVisible ? "" : "ui-hidden"}`}>
      {/* Progress indicators at top */}
      {uiVisible && (
        <div className="story-progress">
          {cards.map((_, index) => (
            <div
              key={index}
              className={`progress-bar ${
                index === currentCard ? "active" : ""
              } ${index < currentCard ? "complete" : ""}`}
            />
          ))}
        </div>
      )}

      {/* Main card viewer */}
      <div
        className="card-viewer"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="card-wrapper" id={`card-${currentCard}`}>
          <CurrentCardComponent
            key={cards[currentCard].id}
            username={username}
            {...cards[currentCard].props}
          />
        </div>
      </div>

      {/* Bottom controls */}
      {uiVisible && (
        <div className="controls-wrapper">
          <div className="story-actions">
            <button
              type="button"
              className="nav-button nav-button-left"
              onClick={handlePrev}
              disabled={currentCard === 0}
              aria-label="Previous card"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            {currentCard === shareCardIndex && (
              <button
                type="button"
                className="story-action-button share-action-button"
                onClick={handleShare}
                disabled={shareInProgress}
                title="Copy the image and open sharing options"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
                <span aria-live="polite">{shareFeedback || "Share"}</span>
              </button>
            )}
            <button
              type="button"
              className="nav-button nav-button-right"
              onClick={handleNext}
              disabled={currentCard >= totalCards - 1}
              aria-label="Next card"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      )}
      {!uiVisible && (
        <div className="controls-wrapper controls-hidden">
          <button
            type="button"
            className="show-ui-button"
            onClick={handleToggleUI}
            title="Show UI"
            aria-label="Show controls"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

export default WrappedCards;
