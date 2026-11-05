"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { blogMetadata } from "../blogs/metadata.js";
import "../css/Blog.css";
import "../css/InsightsBlogGrid.css";

const ALL_BLOGS = [...blogMetadata].sort(
  (a, b) => new Date(b.date || "1970-01-01") - new Date(a.date || "1970-01-01")
);

const CATEGORY_ORDER = [
  "SAP Access Management Economics",
  "SAP Access Management in the Age of AI",
  "SAP Access Management Expertise & Capability",
];

const CATEGORY_TABS = CATEGORY_ORDER.filter((category) =>
  ALL_BLOGS.some((b) => b.category === category)
).map((category) => ({ id: category, label: category }));

function InsightsBlogGridInner() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState("all");
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("latest");

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam && CATEGORY_TABS.some((t) => t.id === categoryParam)) {
      setActiveTab(categoryParam);
    }
  }, [searchParams]);

  const visibleBlogs = useMemo(() => {
    let list = ALL_BLOGS;

    if (activeTab !== "all") {
      list = list.filter((b) => b.category === activeTab);
    }

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((b) => b.title.toLowerCase().includes(q));
    }

    if (sortOrder === "oldest") {
      list = [...list].sort(
        (a, b) => new Date(a.date || "1970-01-01") - new Date(b.date || "1970-01-01")
      );
    }

    return list;
  }, [activeTab, query, sortOrder]);

  return (
    <div className="insights-blog-grid">
      <div className="insights-filter-bar">
        <div className="insights-tabs">
          <button
            type="button"
            className={`insights-tab ${activeTab === "all" ? "active" : ""}`}
            onClick={() => setActiveTab("all")}
          >
            All Content <span className="insights-tab-count">{ALL_BLOGS.length}</span>
          </button>
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`insights-tab ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}{" "}
              <span className="insights-tab-count">
                {ALL_BLOGS.filter((b) => b.category === tab.id).length}
              </span>
            </button>
          ))}
        </div>

        <div className="insights-controls">
          <div className="insights-search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="11" cy="11" r="7" stroke="#9ca3af" strokeWidth="2" />
              <path d="M21 21l-4.35-4.35" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              placeholder="Search articles, topics or tags..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <select
            className="insights-sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="latest">Latest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      <div className="blogs-container">
        <div className="blogs-grid">
          {visibleBlogs.length === 0 && <p>No articles match your search.</p>}
          {visibleBlogs.map((metadata) => {
            const imageUrl =
              typeof metadata.image === "string" ? metadata.image : metadata.image?.src;
            return (
              <Link
                key={metadata.id || metadata.slug}
                href={`/blogs/${metadata.slug}`}
                className="inner-news-blogs-container"
                style={{ textDecoration: "none" }}
                aria-label={`Read more about ${metadata.title}`}
              >
                <div className="blog-text">
                  <p className="text-black">BLOG</p>
                  <h3 className="sub-big-heading-text-black">{metadata.title}</h3>
                </div>
                <div
                  className="image-hover-text-come"
                  style={{ backgroundImage: `url(${imageUrl})` }}
                >
                  <div className="inner-text-come">
                    <div>
                      <p className="small-text-black">{metadata.excerpt}</p>
                    </div>
                    <span className="read-more-btn-blue">
                      Read More <i className="bi bi-arrow-right arrow-icon"></i>
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function InsightsBlogGrid() {
  return (
    <Suspense fallback={null}>
      <InsightsBlogGridInner />
    </Suspense>
  );
}
