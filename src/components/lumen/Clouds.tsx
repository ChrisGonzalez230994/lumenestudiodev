/**
 * Slow drifting brand-coloured clouds behind the whole page.
 * Pure CSS (transform-only animations on radial gradients), no blur filters.
 */
export function Clouds() {
  return (
    <div aria-hidden="true" className="v2-clouds">
      <span className="v2-cloud v2-cloud-1" />
      <span className="v2-cloud v2-cloud-2" />
      <span className="v2-cloud v2-cloud-3" />
      <span className="v2-cloud v2-cloud-4" />
      <span className="v2-cloud v2-cloud-5" />
      <span className="v2-smoke v2-smoke-1" />
      <span className="v2-smoke v2-smoke-2" />
    </div>
  );
}
