import type { Metadata } from "next";
import { SiteShell } from "../components/site-shell";
import { ReviewForm } from "../components/review-form";

export const metadata: Metadata = {
  title: "Reviews",
  description: "Share your experience with Accountant Services.",
};

export default function ReviewsPage() {
  return <SiteShell>
    <section className="reviews-section">
      <div className="page-shell reviews-layout">
        <div className="reviews-intro">
          <span className="reviews-eyebrow">Your experience matters</span>
          <h1>A few words.<br /><em>A real difference.</em></h1>
          <p>Tell us about your experience with Accountant Services. Your feedback helps us improve and helps other businesses choose their support with confidence.</p>
          <div className="reviews-guidance">
            <h2>What made a difference?</h2>
            <p>You might share the support you received, what working with our team was like, or how we helped your business.</p>
            <p>Please leave out private financial information, account numbers and other sensitive details.</p>
          </div>
          <a href="/contact#quotation">Need help with your account? Contact our team</a>
        </div>
        <ReviewForm />
      </div>
    </section>
  </SiteShell>;
}
