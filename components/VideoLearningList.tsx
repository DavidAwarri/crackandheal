"use client";

import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";

interface Video {
  title: string;
  description: string;
  thumbnail: string;
}

interface VideoLearningListProps {
  videos: Video[];
}

export default function VideoLearningList({
  videos,
}: VideoLearningListProps) {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  useEffect(() => {
    if (!selectedVideo) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedVideo(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedVideo]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {videos.map((video) => (
          <button
            key={video.title}
            type="button"
            className="group text-left"
            onClick={() => setSelectedVideo(video)}
            aria-label={`Preview: ${video.title}`}
          >
            <div className="relative overflow-hidden rounded-xl mb-4 h-44">
              <img
                src={video.thumbnail}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/15 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <span className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                </span>
              </div>
            </div>
            <h3 className="font-semibold text-stone-800 text-sm mb-2 group-hover:text-primary transition-colors">
              {video.title}
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              {video.description}
            </p>
            <span className="mt-2 inline-block text-xs font-medium text-primary">
              Preview — video coming soon
            </span>
          </button>
        ))}
      </div>

      {selectedVideo && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedVideo(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-preview-title"
            className="relative w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8 shadow-xl"
          >
            <button
              type="button"
              onClick={() => setSelectedVideo(null)}
              className="absolute right-4 top-4 rounded-md p-2 text-stone-500 hover:bg-stone-100 hover:text-stone-900"
              aria-label="Close video preview"
            >
              <X className="h-5 w-5" />
            </button>
            <h2
              id="video-preview-title"
              className="pr-10 font-serif text-xl font-bold text-primary"
            >
              {selectedVideo.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-700">
              {selectedVideo.description}
            </p>
            <p className="mt-6 rounded-lg bg-[#F1F2EC] p-4 text-sm text-stone-700">
              This video is being prepared and will be available here soon.
            </p>
          </section>
        </div>
      )}
    </>
  );
}
