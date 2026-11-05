import React from "react";

export default function BlogNumberedCards({ items }) {
  return (
    <div className="blog-numbered-cards">
      {items.map((item, i) => (
        <div key={i} className="blog-numbered-card">
          <span className="blog-numbered-card-badge">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
