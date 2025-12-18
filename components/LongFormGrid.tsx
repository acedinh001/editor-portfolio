'use client';

export default function LongFormGrid() {
  const videos = [
    { id: 'dQw4w9WgXcQ', title: 'Project One' },
    { id: 'dQw4w9WgXcQ', title: 'Project Two' },
    { id: 'dQw4w9WgXcQ', title: 'Project Three' },
    { id: 'dQw4w9WgXcQ', title: 'Project Four' },
    { id: 'dQw4w9WgXcQ', title: 'Project Five' },
    { id: 'dQw4w9WgXcQ', title: 'Project Six' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {videos.map((video, index) => (
        <a
          key={index}
          href={`https://www.youtube.com/watch?v=${video.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative rounded-xl overflow-hidden border border-white/10 hover:border-[#A8E063]/50 transition-all duration-300 hover:scale-[1.02]"
          style={{ aspectRatio: '16/9' }}
        >
          <iframe
            src={`https://www.youtube.com/embed/${video.id}`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            className="absolute inset-0 w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </a>
      ))}
    </div>
  );
}
