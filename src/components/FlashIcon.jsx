/** Camera icon with a flash burst — loops slowly, and fires on hover/focus of its parent .brand */
export default function FlashIcon({ size = 22 }) {
  return (
    <span className="flash-icon" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 32 32" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 11h4l1.6-2.6h6.8L19 11h8a1.5 1.5 0 0 1 1.5 1.5V24A1.5 1.5 0 0 1 27 25.5H5A1.5 1.5 0 0 1 3.5 24V12.5A1.5 1.5 0 0 1 5 11z" />
        <circle cx="16" cy="17.5" r="4.6" className="lens" />
        <circle cx="16" cy="17.5" r="1.6" fill="currentColor" stroke="none" className="pupil" />
      </svg>
      <i className="bolt" />
      <i className="ray r1" /><i className="ray r2" /><i className="ray r3" />
    </span>
  )
}
