import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { reviews, type CustomerReview } from "@/data/reviews";
import { business } from "@/data/business";
import { cn } from "@/lib/utils";

export function ReviewCard({ review, compact = false }: { review: CustomerReview; compact?: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.text.length > 255;

  return (
    <article className="dandy-card flex h-full flex-col bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1 text-amber" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }, (_, index) => <Star key={index} aria-hidden="true" className="h-4 w-4 fill-current" />)}
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Google Review</span>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <h3 className="font-display text-lg font-bold text-ink">{review.name}</h3>
        {review.localGuide && <span className="rounded-full bg-sky-mist px-2.5 py-1 text-[10px] font-bold text-ink">Local Guide</span>}
      </div>
      <p className={cn("mt-3 text-sm leading-7 text-body/85", compact && isLong && !expanded && "line-clamp-5")}>
        {review.text}
      </p>
      {compact && isLong && (
        <button type="button" className="mt-2 w-fit text-sm font-bold text-coastal-blue underline underline-offset-4" onClick={() => setExpanded((value) => !value)}>
          {expanded ? "Read less" : "Read more"}
        </button>
      )}
      {review.reply && (
        <div className="mt-5 border-l-2 border-coastal-blue bg-sky-mist p-4">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-ink">Reply from Olivia</p>
          <p className="mt-2 text-sm leading-6 text-body/85">{review.reply}</p>
        </div>
      )}
      {review.tags && (
        <div className="mt-5 flex flex-wrap gap-2">
          {review.tags.map((tag) => <span key={tag} className="rounded-full border border-ink/20 px-2.5 py-1 text-xs font-semibold text-muted">{tag}</span>)}
        </div>
      )}
    </article>
  );
}

export function ReviewCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const review = reviews[active];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % reviews.length), 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const move = (direction: number) => setActive((current) => (current + direction + reviews.length) % reviews.length);
  if (!review) return null;

  return (
    <div className="mx-auto max-w-3xl" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div aria-live="polite" className="min-h-[18rem]">
        <ReviewCard review={review} compact />
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex gap-2">
          {reviews.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Show review ${index + 1} of ${reviews.length}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => setActive(index)}
              className={cn("h-2.5 w-2.5 rounded-full border border-ink transition-colors", index === active ? "bg-coastal-blue" : "bg-transparent")}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" aria-label="Previous review" onClick={() => move(-1)} className="rounded-full border-2 border-ink"><ArrowLeft /></Button>
          <Button variant="outline" size="icon" aria-label="Next review" onClick={() => move(1)} className="rounded-full border-2 border-ink"><ArrowRight /></Button>
        </div>
      </div>
      <a href={business.facebook} target="_blank" rel="noreferrer" className="mt-5 inline-block text-sm font-bold text-coastal-blue underline underline-offset-4">Read more reviews on Facebook</a>
    </div>
  );
}