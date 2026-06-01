import { Container } from "@/components/ui/Container";

type Review = {
  quote: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;
  source: "App Store" | "Google Play";
};

// REPLACE THESE WITH REAL APP STORE / PLAY STORE REVIEWS.
// Plan: real name, real rating, real date. Authentic > polished. Never fabricate.
// If you have only 1–2 real reviews, leave just those — the section auto-hides when empty.
const reviews: Review[] = [];

export function Testimonials() {
  if (reviews.length === 0) return null;

  return (
    <section id="testimonials" className="relative bg-bg-alt py-20 sm:py-28">
      <Container>
        <h2 className="text-center text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          People are saying nice things.
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <ReviewCard key={i} review={r} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex h-full flex-col rounded-[16px] border border-border bg-bg-card/60 p-6">
      <div className="flex items-center gap-1 text-accent" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} aria-hidden>
            {i < review.rating ? "★" : "☆"}
          </span>
        ))}
      </div>
      <blockquote className="mt-4 grow text-text-primary">"{review.quote}"</blockquote>
      <figcaption className="mt-6 text-sm text-text-muted">
        <span className="font-semibold text-text-primary">{review.author}</span>
        <span className="mx-1">·</span>
        <span className="font-mono tabular">{review.date}</span>
        <span className="mx-1">·</span>
        <span>{review.source}</span>
      </figcaption>
    </figure>
  );
}
