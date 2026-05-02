"use client";

export default function ShareButton({ title }: { title: string }) {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="bg-brand-bg border border-brand-border rounded-xl p-4 text-center">
      <p className="font-body text-xs text-brand-muted mb-2">¿Te gustó esta propiedad?</p>
      <button
        onClick={handleShare}
        className="font-body text-xs text-brand-primary hover:text-brand-primary/70 transition-colors flex items-center gap-1.5 mx-auto"
      >
        <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
        </svg>
        Compartir propiedad
      </button>
    </div>
  );
}
