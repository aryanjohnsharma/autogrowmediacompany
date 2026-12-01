import './dither-button.css';

export function DitherButton({ as: Component = 'button', children, quiet = false, arrow = true, className = '', type, ...props }) {
  return (
    <Component
      className={`dh-dbutton ${className}`.trim()}
      data-quiet={quiet ? '' : undefined}
      type={Component === 'button' ? type || 'button' : undefined}
      {...props}
    >
      {children}
      {arrow && (
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 8h9.5M8.5 4l4 4-4 4" />
        </svg>
      )}
    </Component>
  );
}

export default DitherButton;
