"use client";

import { useState, useRef } from "react";
import { PlayIcon, XMarkIcon, SpeakerWaveIcon, SpeakerXMarkIcon } from "@heroicons/react/24/solid";
import SectionHeading from "@/components/ui/SectionHeading";

const videos = [
  {
    id: 1,
    title: "Behind the Scenes: Festive Collection",
    duration: "1:24",
    poster: "https://picsum.photos/seed/video-1/600/800",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    tag: "Featured",
  },
  {
    id: 2,
    title: "How to Style Anarkali Kurtis",
    duration: "2:15",
    poster: "https://picsum.photos/seed/video-2/600/800",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    tag: "Styling Tips",
  },
  {
    id: 3,
    title: "Our Udaipur Boutique Tour",
    duration: "3:40",
    poster: "https://picsum.photos/seed/video-3/600/800",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    tag: "Store Tour",
  },
  {
    id: 4,
    title: "Wedding Season Lookbook",
    duration: "2:52",
    poster: "https://picsum.photos/seed/video-4/600/800",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    tag: "Lookbook",
  },
];

export default function VideoShowcase() {
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [muted, setMuted] = useState(true);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  const openVideo = (id: number) => {
    setPlayingId(id);
    setTimeout(() => {
      modalVideoRef.current?.play();
    }, 100);
  };

  const closeVideo = () => {
    modalVideoRef.current?.pause();
    setPlayingId(null);
  };

  const activeVideo = videos.find((v) => v.id === playingId);

  return (
    <>
      <section className="py-16 md:py-20 bg-gradient-to-b from-brand-cream to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Wear It Your Way"
            subtitle="Watch our styling videos, boutique tours, and customer lookbooks"
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            {videos.map((video, i) => (
              <button
                key={video.id}
                onClick={() => openVideo(video.id)}
                className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 aspect-[3/4] bg-gray-900 cursor-pointer animate-fade-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={video.poster}
                  alt={video.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Tag */}
                <span className="absolute top-3 left-3 bg-brand-gold text-brand-deep-rose text-xs font-bold px-2.5 py-1 rounded-full">
                  {video.tag}
                </span>

                {/* Duration */}
                <span className="absolute top-3 right-3 bg-black/60 text-white text-xs px-2 py-0.5 rounded-full backdrop-blur-sm">
                  ▶ {video.duration}
                </span>

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-brand-gold group-hover:scale-110 transition-all duration-300 animate-pulse-gold">
                    <PlayIcon className="w-8 h-8 md:w-10 md:h-10 text-white group-hover:text-brand-deep-rose ml-1 transition-colors" />
                  </div>
                </div>

                {/* Title */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white text-left">
                  <h3 className="font-display font-semibold text-sm md:text-base leading-tight">
                    {video.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <button
            onClick={closeVideo}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 w-10 h-10 rounded-full flex items-center justify-center transition-all z-10"
            aria-label="Close video"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>

          <div className="relative w-full max-w-4xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
            <video
              ref={modalVideoRef}
              src={activeVideo.src}
              poster={activeVideo.poster}
              controls
              muted={muted}
              playsInline
              className="w-full h-full object-contain"
            />
            <button
              onClick={() => setMuted(!muted)}
              className="absolute bottom-16 right-4 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white w-10 h-10 rounded-full flex items-center justify-center transition-all"
            >
              {muted ? <SpeakerXMarkIcon className="w-5 h-5" /> : <SpeakerWaveIcon className="w-5 h-5" />}
            </button>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-white/90 max-w-md px-4">
            <p className="font-display text-lg font-semibold">{activeVideo.title}</p>
            <p className="text-sm text-white/60">{activeVideo.tag} · {activeVideo.duration}</p>
          </div>
        </div>
      )}
    </>
  );
}
