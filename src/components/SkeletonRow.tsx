import "./SkeletonRow.css";

// Shimmering placeholder rows shown while the user list loads, so the
// page doesn't jump from blank to full once data arrives.
export function SkeletonRows({ count = 5 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div className="skeleton-row" key={i}>
          <span className="skeleton-tab" />
          <div className="skeleton-lines">
            <span className="skeleton-line skeleton-line--wide" />
            <span className="skeleton-line skeleton-line--narrow" />
          </div>
        </div>
      ))}
    </>
  );
}
