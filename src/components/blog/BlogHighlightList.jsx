import React from "react";

export default function BlogHighlightList({ items }) {
  return (
    <div className="blog-highlight-list">
      {items.map((text, i) => (
        <div key={i} className="blog-highlight-list-item">
          <span className="blog-highlight-list-number">
            {String(i + 1).padStart(2, "0")}.
          </span>
          <span>{text}</span>
        </div>
      ))}
    </div>
  );
}
