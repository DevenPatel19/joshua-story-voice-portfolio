
"use client";

import { useCallback, useEffect, useRef, useState } from "react";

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
    src: "/audio/demo/Joshua Story - Video Game Demo.mp3",
  },
  {
    title: "Commercial Demo",
    subtitle: "Voice Sample",
    src: "/audio/demo/Joshua Story - Commercial Demo.mp3",
  },
  {
    title: "Animation Demo",
    subtitle: "Voice Sample",
    src: "/audio/demo/JoshuaStory_Animation.mp3",
  },
];

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

type AudioTrackProps = {
  track: (typeof tracks)[number];
  index: number;
  onActivate: (index: number) => void;
  registerPause: (index: number, pause: (() => void) | null) => void;
};

function AudioTrack({
  track,
  index,
  onActivate,
  registerPause,
}: AudioTrackProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Register this track's pause function with the parent.
  useEffect(() => {
    registerPause(index, () => {
      audioRef.current?.pause();
    });

    return () => {
      registerPause(index, null);
    };
  }, [index, registerPause]);

  function readDuration() {
    const audio = audioRef.current;

    if (!audio) return;

    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      setDuration(audio.duration);
    }
  }

  function handleTimeUpdate() {
    const audio = audioRef.current;

    if (!audio) return;

    setCurrentTime(audio.currentTime);
    readDuration();
  }

  async function handlePlay() {
    const audio = audioRef.current;

    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    // Pause all other tracks before starting this one.
    onActivate(index);

    try {
      await audio.play();
    } catch (error) {
      console.error(`Playback failed for ${track.title}:`, error);
    }
  }

  function handleSeek(value: number) {
    const audio = audioRef.current;

    if (!audio || !Number.isFinite(audio.duration)) return;

    audio.currentTime = value;
    setCurrentTime(value);
  }

  return (
    <div className="audio-track">
      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onLoadedMetadata={readDuration}
        onDurationChange={readDuration}
        onLoadedData={readDuration}
        onCanPlay={readDuration}
        onTimeUpdate={handleTimeUpdate}
        onSeeked={handleTimeUpdate}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
        }}
        onError={() => {
          console.error(
            `Unable to load ${track.title}:`,
            audioRef.current?.error
          );
        }}
      />

      <button
        className="audio-play-button"
        onClick={handlePlay}
        aria-label={
          isPlaying ? `Pause ${track.title}` : `Play ${track.title}`
        }
      >
        {isPlaying ? "Ⅱ" : "▶"}
      </button>

      <div className="audio-track-info">
        <div className="audio-track-heading">
          <span className="audio-track-title">{track.title}</span>

          <span className="audio-track-subtitle">
            {track.subtitle}
          </span>
        </div>

        <div className="audio-progress-container">
          <input
            type="range"
            min={0}
            max={duration > 0 ? duration : 1}
            step={0.1}
            value={Math.min(currentTime, duration || 1)}
            disabled={duration <= 0}
            onChange={(event) =>
              handleSeek(Number(event.target.value))
            }
            aria-label={`Seek ${track.title}`}
          />

          <span className="audio-time">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function AudioPlayer() {
  // Store pause functions rather than child audio element references.
  const pauseFunctions = useRef<Array<(() => void) | null>>([]);

  const registerPause = useCallback(
    (index: number, pause: (() => void) | null) => {
      pauseFunctions.current[index] = pause;
    },
    []
  );

  function handleActivate(index: number) {
    pauseFunctions.current.forEach((pause, pauseIndex) => {
      if (pause && pauseIndex !== index) {
        pause();
      }
    });
  }

  return (
    <section className="audio-player" aria-label="Voice demos">
      <h2>Voice Demos</h2>

      <div className="audio-track-list">
        {tracks.map((track, index) => (
          <AudioTrack
            key={track.src}
            track={track}
            index={index}
            onActivate={handleActivate}
            registerPause={registerPause}
          />
        ))}
      </div>
    </section>
  );
}
