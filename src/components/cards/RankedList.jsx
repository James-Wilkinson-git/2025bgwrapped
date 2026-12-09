function RankedList({
  label,
  items = [],
  nameKey,
  columns,
  limit = 8,
}) {
  const metricColumns = {
    gridTemplateColumns: `repeat(${columns.length}, minmax(4.4em, max-content))`,
  };
  const topItems = items.slice(0, limit);

  return (
    <div className="ranked-list">
      <div className="ranked-list-header">
        <span className="ranked-list-position">#</span>
        <span className="ranked-list-name">{label}</span>
        <span className="ranked-list-metrics" style={metricColumns}>
          {columns.map((column) => (
            <span className="ranked-list-column" key={column.key}>
              {column.label}
            </span>
          ))}
        </span>
      </div>
      <ol className="ranked-list-rows">
        {topItems.map((item, index) => (
          <li
            className="ranked-list-row"
            key={item[nameKey] ?? item.gameId ?? index}
          >
            <span className="ranked-list-position">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="ranked-list-name" title={item[nameKey]}>
              {item[nameKey]}
            </span>
            <span className="ranked-list-metrics" style={metricColumns}>
              {columns.map((column) => (
                <span className="ranked-list-value" key={column.key}>
                  {item[column.key] ?? "-"}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default RankedList;
