
"use client";

import { useRef, useState } from "react";

const tracks = [
  // {
  //   title: "Children's Stories",
  //   subtitle: "Voice Sample",
  //   src: "/audio/CHILDREN_Stories.mp3",
  // },
  // {
  //   title: "Animation / Character",
  //   subtitle: "Voice Sample",
  //   src: "/audio/JoshuaStory_4female_Sample.mp3",
  // },
  // {
  //   title: "Audiobook - Fantasy",
  //   subtitle: "Solo",
  //   src: "/audio/Wild%20Waters%20Studio%20-%20Audiobook%20-%20Fantasy%20%28Solo%29.mp3",
  // },
  // {
  //   title: "Audiobook - Horror",
  //   subtitle: "Multicast",
  //   src: "/audio/Wild%20Waters%20Studio%20-%20Audiobook%20-%20Horror%20%28Multicast%29.mp3",
  // },
  // {
  //   title: "Audiobook - LitRPG",
  //   subtitle: "Duet",
  //   src: "/audio/Wild%20Waters%20Studio%20-%20Audiobook%20-%20LitRPG%20%28Duet%29.mp3",
  // },
  // {
  //   title: "Audiobook - Science Fiction",
  //   subtitle: "Solo",
  //   src: "/audio/Wild%20Waters%20Studio%20-%20Audiobook%20-%20Science%20Fiction%20%28Solo%29.mp3",
  // },
  {
    title: "Video Game Demo",
    subtitle: "Voice Sample",
    src: "/audio/Joshua Story_Animation.mp3",
  },
  {
    title: "Commerical Demo",
    subtitle: "Voice Sample",
    src: "/audio/Joshua Story - Commercial Demo.mp3",
  },
  {
    title: "Animation Demo",
    subtitle: "Voice Sample",
    src: "/audio/CHILDREN_Stories.mp3",
  },
];

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

export default function AudioPlayer() {
  const audioRefs = useRef<(HTMLAudioElement | null)[]>([]);

  const [currentTrack, setCurrentTrack] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [durations, setDurations] = useState<Record<number, number>>({});

  function handlePlay(index: number) {
    const selectedAudio = audioRefs.current[index];

    if (!selectedAudio) return;

    // Pause all other tracks.
    audioRefs.current.forEach((audio, audioIndex) => {
      if (audio && audioIndex !== index) {
        audio.pause();
      }
    });

    // Toggle the selected track.
    if (currentTrack === index && !selectedAudio.paused) {
      selectedAudio.pause();
      setIsPlaying(false);
      return;
    }

    if (currentTrack !== index) {
      selectedAudio.currentTime = 0;
      setCurrentTime(0);
      setCurrentTrack(index);
    }

    selectedAudio.play()
      .then(() => setIsPlaying(true))
      .catch((error) => {
        console.error("Audio playback failed:", error);
        setIsPlaying(false);
      });
  }

  function handleTimeUpdate(index: number) {
    if (currentTrack === index) {
      setCurrentTime(audioRefs.current[index]?.currentTime ?? 0);
    }
  }

  function handleDurationChange(index: number) {
    const duration = audioRefs.current[index]?.duration;

    if (duration && Number.isFinite(duration)) {
      setDurations((previous) => ({
        ...previous,
        [index]: duration,
      }));
    }
  }

  function handleSeek(value: number) {
    if (currentTrack === null) return;

    const audio = audioRefs.current[currentTrack];

    if (audio) {
      audio.currentTime = value;
      setCurrentTime(value);
    }
  }

  return (
    <section className="audio-player" aria-label="Voice demos">
      <h2>Voice Demos</h2>

      <div className="audio-track-list">
        {tracks.map((track, index) => {
          const isActive = currentTrack === index;
          const duration = durations[index] ?? 0;

          return (
            <div className="audio-track" key={track.src}>
              <audio
                ref={(element) => {
                  audioRefs.current[index] = element;
                }}
                src={track.src}
                preload="metadata"
                onLoadedMetadata={() => handleDurationChange(index)}
                onTimeUpdate={() => handleTimeUpdate(index)}
                onPlay={() => {
                  setCurrentTrack(index);
                  setIsPlaying(true);
                }}
                onPause={() => {
                  if (currentTrack === index) {
                    setIsPlaying(false);
                  }
                }}
                onEnded={() => {
                  if (currentTrack === index) {
                    setIsPlaying(false);
                    setCurrentTime(0);
                  }
                }}
              />

              <button
                className="audio-play-button"
                onClick={() => handlePlay(index)}
                aria-label={
                  isActive && isPlaying
                    ? `Pause ${track.title}`
                    : `Play ${track.title}`
                }
              >
                {isActive && isPlaying ? "Ⅱ" : "▶"}
              </button>

              <div className="audio-track-info">
                <div className="audio-track-heading">
                  <span className="audio-track-title">
                    {track.title}
                  </span>
                  <span className="audio-track-subtitle">
                    {track.subtitle}
                  </span>
                </div>

                <div className="audio-progress-container">
                  <input
                    type="range"
                    min="0"
                    max={duration || 0}
                    step="0.1"
                    value={isActive ? currentTime : 0}
                    disabled={!isActive || !duration}
                    onChange={(event) =>
                      handleSeek(Number(event.target.value))
                    }
                    aria-label={`Seek ${track.title}`}
                  />

                  <span className="audio-time">
                    {isActive ? formatTime(currentTime) : "0:00"}
                    {" / "}
                    {formatTime(duration)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
