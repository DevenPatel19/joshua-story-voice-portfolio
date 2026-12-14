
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
    { id: "8oQQPlZoJPE", title: "It Reaches" },
    { id: "zjrxWOPbhsY", title: "Above" },
    { id: "QEoKNN_o7-c", title: "Heroes of Newerth", start: 2 },
    { id: "xjVx7Nb6_vE", title: "Chimeras 9" },
  ],

  Animation: [
    { id: "3ODCQse46ho", title: "Noomara" },
    { id: "LaSSVV7cKZ8", title: "Rexxi - Frank the Robot" },
    { id: "_IC_zGHroeA", title: "FFXII in a Nutshell", start: 216 },
    { id: "xmFAkmWJ8mU", title: "Spiderman" },
    // { id: "ePeRtqu9xwA", title: "Animation Demo 4", start: 96 },
  ],

  Commercial: [
    { id: "tFZj1ylwqTE", title: "Alexander the Grape" },
    { id: "f6j4LQHtjc0", title: "Grimps - Trailer" },
    { id: "hLw4WcVNu78", title: "It Reaches - Trailer" },
    { id: "7FqVyJuVCfs", title: "ADT - Wifi Master Key" },
  ],

  "In the Wild": [
    { id: "hza5I1jBSHE", title: "LitRPG Con 26 Farewell" },
    { id: "ChwhOSZvzb4", title: "LitRPG Con 26 Narrators" },
    { id: "ZfSWbPQ_e6A", title: "Finding Skeletor " },
    { id: "yt_XPMc5cgs", title: "Fluffy Pip Pippin BTS" },
  ],
};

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

        {/* Video category navigation */}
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

        {/* Video gallery */}
        <div className="video-grid">
          {videos.map((video) => (
            <article className="video-card" key={video.id}>
              {activeVideo === video.id ? (
                <div className="youtube-player">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1${
                      video.start ? `&start=${video.start}` : ""
                    }`}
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
      </section>
    </SiteLayout>
  );
}
