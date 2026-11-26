"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { reviewFormEndpoint, validReviewEndpoint } from "../lib/review-settings";

type Review = { name: string; company: string; rating: number; message: string; permission: boolean };

export function ReviewForm() {
  const endpoint = validReviewEndpoint(reviewFormEndpoint);
  const [rating, setRating] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [preview, setPreview] = useState<Review | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  function showPreview(event: FormEvent<HTMLFormElement>) {
    // A configured form uses native HTTPS POST. Formspree handles confirmation,
    // validation and spam challenges; never show a fabricated success locally.
    if (endpoint) return;
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setPreview({ name: String(data.get("name")).trim(), company: String(data.get("company")).trim(), rating, message: String(data.get("review")).trim(), permission: data.get("permission") === "on" });
    requestAnimationFrame(() => previewRef.current?.focus());
  }

  return <div className="review-card">
    <h2>Share your experience</h2>
    <p className="review-preview-notice" id="review-preview-notice">{endpoint
      ? <>Your review will be sent securely through Formspree to our team. It will not appear publicly automatically. We only use it in marketing if you give permission below.</>
      : <><strong>Local preview only.</strong> This form does not send, save or publish your review. We’re connecting Formspree; submissions are not available yet.</>}</p>
    <form className="review-form" action={endpoint} method="post" onSubmit={showPreview} aria-describedby="review-preview-notice" onChange={() => setPreview(null)}>
      <input type="hidden" name="_subject" value="New Accountant Services website review" />
      <fieldset className="review-rating">
        <legend>Your rating <span>(required)</span></legend>
        <div className="review-stars">{[1, 2, 3, 4, 5].map(value => <label key={value} className={value <= rating ? "is-selected" : ""}>
          <input type="radio" name="rating" value={value} checked={rating === value} onChange={() => setRating(value)} required aria-label={`${value} ${value === 1 ? "star" : "stars"}`} />
          <span aria-hidden="true">★</span>
        </label>)}</div>
        <span className="review-rating-description" aria-live="polite">{rating ? `${rating} out of 5 stars` : "Choose a star rating"}</span>
      </fieldset>
      <div className="review-field-row">
        <label>Your name <span>(required)</span><input name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*" /></label>
        <label>Company <span>(optional)</span><input name="company" autoComplete="organization" maxLength={120} /></label>
      </div>
      <label>Your review <span>(required)</span><textarea name="review" required minLength={10} maxLength={3000} rows={6} placeholder="Tell us about your experience…" /></label>
      <label className="review-permission"><input type="checkbox" name="permission" /><span>I give Accountant Services permission to use my review, name and company name on its website and in marketing materials. <span>(Optional)</span></span></label>
      <p className="review-privacy">Only share details you are comfortable making public. Read our <a href="/privacy-policy">privacy policy</a>.</p>
      <button className="button button-accent" type="submit" disabled={!endpoint && !ready}>{endpoint ? "Send your review" : "Preview your review"}</button>
      {endpoint ? <p className="review-privacy">You’ll continue to Formspree to complete your submission. Your details will be processed by Formspree on our behalf.</p> : <noscript><p>Enable JavaScript to preview your review. Nothing will be submitted.</p></noscript>}
    </form>
    {preview && <div className="review-result" ref={previewRef} tabIndex={-1} role="region" aria-label="Your review preview">
      <h3>Your review preview</h3>
      <p className="review-result-stars" aria-label={`${preview.rating} out of 5 stars`}>{"★".repeat(preview.rating)}{"☆".repeat(5 - preview.rating)}</p>
      <blockquote>{preview.message}</blockquote>
      <p><strong>{preview.name}</strong>{preview.company && <> · {preview.company}</>}</p>
      <p>{preview.permission ? "Marketing permission selected." : "Marketing permission not selected."} Nothing has been sent or saved.</p>
    </div>}
  </div>;
}
