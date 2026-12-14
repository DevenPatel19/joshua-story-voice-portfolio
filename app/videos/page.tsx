
"use client";

import { useState } from "react";
import SiteLayout from "@/components/SiteLayout";
import Image from "next/image";

type YouTubeVideo = {
  id: string;
  title: string;
  start?: number;
};

const videoCategories: Record<string, YouTubeVideo[]> = {
  "Video Games": [
    { id: "f6j4LQHtjc0", title: "Video Game Demo 1" },
    { id: "hLw4WcVNu78", title: "Video Game Demo 2" },
    { id: "zjrxWOPbhsY", title: "Video Game Demo 3" },
    { id: "QEoKNN_o7-c", title: "Video Game Demo 4", start: 2 },
  ],
  Animation: [
    { id: "xmFAkmWJ8mU", title: "Animation Demo 1" },
    { id: "3ODCQse46ho", title: "Animation Demo 2" },
    { id: "_IC_zGHroeA", title: "Animation Demo 3", start: 216 },
    { id: "ePeRtqu9xwA", title: "Animation Demo 4", start: 96 },
  ],
  Commercial: [
    { id: "tFZj1ylwqTE", title: "Commercial Demo 1" },
    { id: "xsUMpxhYlwM", title: "Commercial Demo 2", start: 101 },
    { id: "7FqVyJuVCfs", title: "Commercial Demo 3" },
  ],
  "In the Wild": [],
} satisfies Record<string, YouTubeVideo[]>;

const localVideos = [
  {
    title: "Video Sample 1",
    src: "/video/2026-07-13-182525375.mp4",
  },
  {
    title: "Video Sample 2",
    src: "/video/20260710_094132.mp4",
  },
  {
    title: "Instagram Campaign",
    src: "/video/InstagramCampaign2_marketing.mp4",
  },
  {
    title: "LitRPG Convention",
    src: "/video/litrpgcon2026_raw.mp4",
  },
];

type Category = keyof typeof videoCategories;

export default function VideosPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<Category>("Video Games");

  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const videos = videoCategories[selectedCategory];

  return (
    <SiteLayout>
      <section className="content-panel video-gallery">
        <h1>Video Gallery</h1>

        <p className="content-intro">
          Explore voice acting performances, animation, commercial work,
          and moments from behind the microphone.
        </p>

        <div className="content-divider" />

        <nav className="video-categories" aria-label="Video categories">
          {(Object.keys(videoCategories) as Category[]).map((category) => (
            <button
              key={category}
              type="button"
              className={`video-category-button ${
                selectedCategory === category ? "active" : ""
              }`}
              onClick={() => {
                setSelectedCategory(category);
                setActiveVideo(null);
              }}
            >
              {category}
            </button>
          ))}
        </nav>

        <div className="content-divider" />

        {selectedCategory === "In the Wild" ? (
          <div className="video-grid">
            {localVideos.map((video) => (
              <article className="video-card" key={video.src}>
                <video controls preload="none">
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
                <h2>{video.title}</h2>
              </article>
            ))}
          </div>
        ) : (
          <div className="video-grid">
            {videos.map((video) => (
              <article className="video-card" key={video.id}>
                {activeVideo === video.id ? (
                  <div className="youtube-player">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1${video.start ? `&start=${video.start}` : ""}`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    className="youtube-thumbnail"
                    onClick={() => setActiveVideo(video.id)}
                    aria-label={`Play ${video.title}`}
                  >
                    <Image
                      src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                      alt={`${video.title} thumbnail`}
                      fill
                      sizes="(max-width: 600px) 100vw, 50vw"
                      loading="lazy"
                      className="youtube-thumbnail-image"
                    />
                    <span className="thumbnail-play-button">▶</span>
                  </button>
                )}

                <h2>{video.title}</h2>
              </article>
            ))}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
