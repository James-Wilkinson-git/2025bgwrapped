import "./Card.css";
import CardFooter from "./CardFooter";
import RankedList from "./RankedList";

function PublishersCard({ username, publishers }) {
  const topPublishers = publishers.slice(0, 10);

  return (
    <div className="wrapped-card">
      <div className="card-content">
        <div className="card-header">
          <h2 className="year-label">2026 BG Wrapped</h2>
          <h1 className="card-title">Top Publishers</h1>
          <p className="username">{username}</p>
        </div>

        <RankedList
          label="Publisher"
          items={topPublishers}
          nameKey="publisher"
          columns={[{ key: "count", label: "Plays" }]}
        />
      </div>
      <CardFooter />
    </div>
  );
}

export default PublishersCard;
