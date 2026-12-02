import "./Card.css";
import CardFooter from "./CardFooter";
import CardWatermark from "./CardWatermark";

function PublishersCard({ username, publishers }) {
  const topPublishers = publishers.slice(0, 8);

  return (
    <div className="wrapped-card">
      <CardWatermark />
      <div className="card-content">
        <div className="card-header">
          <h2 className="year-label">2026 BG Wrapped</h2>
          <h1 className="card-title">Top Publishers</h1>
          <p className="username">{username}</p>
        </div>

        <div className="tags-container">
          <div key="publisher-header" className="tag-item">
            <div className="tag-header-content">
              <span className="tag-text">Publisher</span>
              <span className="tag-count"># of Plays</span>
            </div>
          </div>
          {topPublishers.map((item, index) => (
            <div key={index} className="tag-item">
              <span className="tag-text">{item.publisher}</span>
              <span className="tag-count">{item.count}</span>
            </div>
          ))}
        </div>
      </div>
      <CardFooter />
    </div>
  );
}

export default PublishersCard;
