
"use client";

import { useMemo, useState } from "react";
import SiteLayout from "@/components/SiteLayout";

type Book = {
  id: number;
  title: string;
  author?: string;
  narrator?: string;
  categories: string[];
  format?: string;
  audio?: string;
};

const audiobooks: Book[] = [
  {
    id: 1,
    title: "Fantasy Sample",
    categories: ["Fantasy", "Solo", "Audiobook"],
    format: "Solo Narration",
    audio: "/audio/book-vault/Wild Waters Studio - Audiobook - Fantasy (Solo).mp3",
  },
  {
    id: 2,
    title: "Horror Sample",
    categories: ["Horror", "Multicast", "Audiobook"],
    format: "Multicast Narration",
    audio: "/audio/book-vault/Wild Waters Studio - Audiobook - Horror (Multicast).mp3",
  },
  {
    id: 3,
    title: "LitRPG Sample",
    categories: ["LitRPG", "Duet", "Audiobook"],
    format: "Duet Narration",
    audio: "/audio/book-vault/Wild Waters Studio - Audiobook - LitRPG (Duet).mp3",
  },
  {
    id: 4,
    title: "Science Fiction Sample",
    categories: ["Science Fiction", "Solo", "Audiobook"],
    format: "Solo Narration",
    audio: "/audio/book-vault/Wild Waters Studio - Audiobook - Science Fiction (Solo).mp3",
  },
  {
    id: 5,
    title: "Children Stories Sample",
    categories: ["Science Fiction", "Solo", "Audiobook", "Fantasy"],
    format: "Solo Narration",
    audio: "/audio//book-vaiult/CHILDREN_Stories.mp3",
  },
  {
    id: 6,
    title: "Female Sample",
    categories: ["Science Fiction", "Solo", "Audiobook", "Fantasy"],
    format: "Solo Narration",
    audio: "/audio/book-vault/JoshuaStory_4female_Sample.mp3",
  },
];

const categories = [
  "Fantasy",
  "Horror",
  "Science Fiction",
  "LitRPG",
  "Children's",
  "Nonfiction",
  "Solo",
  "Duet",
  "Multicast",
  "Audiobook",
];

export default function BookVaultPage() {
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  function toggleCategory(category: string) {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category]
    );
  }

  function clearFilters() {
    setSearch("");
    setSelectedCategories([]);
  }

  const filteredBooks = useMemo(() => {
    const searchTerm = search.toLowerCase().trim();

    return audiobooks.filter((book) => {
      const matchesSearch =
        !searchTerm ||
        book.title.toLowerCase().includes(searchTerm) ||
        book.author?.toLowerCase().includes(searchTerm) ||
        book.categories.some((category) =>
          category.toLowerCase().includes(searchTerm)
        );

      const matchesCategories =
        selectedCategories.length === 0 ||
        selectedCategories.every((category) =>
          book.categories.includes(category)
        );

      return matchesSearch && matchesCategories;
    });
  }, [search, selectedCategories]);

  return (
    <SiteLayout>
      <section className="content-panel book-vault">
        <h1>The Book Vault</h1>

        <p className="content-intro">
          Explore audiobook narration, literary genres, and
          storytelling credits.
        </p>

        <div className="content-divider" />

        {/* SEARCH */}
        <div className="book-search">
          <label htmlFor="book-search">Search the Book Vault</label>

          <input
            id="book-search"
            type="search"
            placeholder="Search titles, authors, or keywords..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {/* CATEGORY FILTERS */}
        <div className="book-filters">
          <div className="book-filter-heading">
            <h2>Filter by Category</h2>

            <button
              type="button"
              onClick={clearFilters}
              className="clear-filters"
            >
              Clear Filters
            </button>
          </div>

          <div className="book-filter-list">
            {categories.map((category) => {
              const isActive = selectedCategories.includes(category);

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => toggleCategory(category)}
                  className={`book-filter-button ${
                    isActive ? "active" : ""
                  }`}
                  aria-pressed={isActive}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="content-divider" />

        {/* RESULTS SUMMARY */}
        <div className="book-results-summary" aria-live="polite">
          <p>
            {filteredBooks.length}{" "}
            {filteredBooks.length === 1 ? "result" : "results"} found
          </p>

          {selectedCategories.length > 0 && (
            <p>
              Active filters: {selectedCategories.join(", ")}
            </p>
          )}
        </div>

        {/* BOOK DISPLAY AREA */}
<div className="book-results">
  {filteredBooks.length === 0 ? (
    <p className="book-empty">
      No matching entries found. Try changing your search
      or clearing your filters.
    </p>
  ) : (
    filteredBooks.map((book) => (
      <article className="book-card" key={book.id}>
        <h3>{book.title}</h3>

        {book.format && <p>{book.format}</p>}

        {book.audio && (
          <audio controls preload="none">
            <source src={book.audio} type="audio/mpeg" />
            Your browser does not support audio playback.
          </audio>
        )}
      </article>
    ))
  )}
</div>
      </section>
    </SiteLayout>
  );
}
