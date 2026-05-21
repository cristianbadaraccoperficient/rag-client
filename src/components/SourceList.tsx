import type { Source } from "../types";
import "./SourceList.css";

interface Props {
  sources: Source[];
}

export function SourceList({ sources }: Props) {
  if (sources.length === 0) return null;

  return (
    <div className="source-list">
      <span className="source-header">[sources]</span>
      {sources.map((source, i) => {
        const isLast = i === sources.length - 1;
        const prefix = isLast ? "└─" : "├─";
        const scoreClass =
          source.score > 0.8
            ? "score-high"
            : source.score > 0.5
              ? "score-mid"
              : "score-low";

        return (
          <div key={i} className="source-item">
            <span className="source-prefix">{prefix}</span>
            <span className="source-title">{source.title}</span>
            <span className={`source-score ${scoreClass}`}>
              ({(source.score * 100).toFixed(1)}%)
            </span>
            {source.tags && (
              <span className="source-tags">[{source.tags}]</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
