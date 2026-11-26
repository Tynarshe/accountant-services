// Public submission URL, not an API key. Add the client's verified Formspree
// endpoint here, then rebuild the static site before publishing.
export const reviewFormEndpoint: string = "https://formspree.io/f/mvkaybve";

export function validReviewEndpoint(value: string): string | undefined {
  return /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(value) ? value : undefined;
}
