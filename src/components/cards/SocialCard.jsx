import "./Card.css";
import CardFooter from "./CardFooter";
import CardWatermark from "./CardWatermark";

function SocialCard() {
  return (
    <div className="wrapped-card gradient-pink">
      <CardWatermark />
      <div className="card-content social-card-content">
        <div className="card-header">
          <h2 className="year-label">✨ 2026 BG Wrapped ✨</h2>
          <h1 className="card-title">Let&apos;s Stay Connected</h1>
          <p className="username">Follow along for more board games</p>
        </div>

        <div className="social-links">
          <a
            className="social-link"
            href="https://www.youtube.com/@boardgaymesjames?sub_confirmation=true"
            target="_blank"
            rel="noreferrer"
          >
            <span className="social-icon" aria-hidden="true">
              ▶️
            </span>
            <span>
              <strong>YouTube</strong>
              <small>@boardgaymesjames</small>
            </span>
          </a>
          <a
            className="social-link"
            href="https://www.instagram.com/boardgaymesjames"
            target="_blank"
            rel="noreferrer"
          >
            <span className="social-icon" aria-hidden="true">
              📸
            </span>
            <span>
              <strong>Instagram</strong>
              <small>@boardgaymesjames</small>
            </span>
          </a>
          <a
            className="social-link"
            href="https://www.tiktok.com/@boardgamesjames"
            target="_blank"
            rel="noreferrer"
          >
            <span className="social-icon" aria-hidden="true">
              🎵
            </span>
            <span>
              <strong>TikTok</strong>
              <small>@boardgamesjames</small>
            </span>
          </a>
          <a
            className="social-link"
            href="https://github.com/James-Wilkinson-git"
            target="_blank"
            rel="noreferrer"
          >
            <span className="social-icon" aria-hidden="true">
              🧑‍💻
            </span>
            <span>
              <strong>GitHub</strong>
              <small>James-Wilkinson-git</small>
            </span>
          </a>
        </div>
      </div>
      <CardFooter />
    </div>
  );
}

export default SocialCard;
