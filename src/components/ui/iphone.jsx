import { useId } from 'react';

const PHONE_WIDTH = 433;
const PHONE_HEIGHT = 882;
const SCREEN = { x: 21.25, y: 19.25, width: 389.5, height: 843.5, radius: 55.75 };

/** A responsive iPhone frame with a transparent, composable screen area. */
export function Iphone({ children, className = '', style, videoSrc, ...props }) {
  const maskId = `iphone-screen-${useId().replaceAll(':', '')}`;

  return (
    <div
      className={`iphone-mockup ${className}`.trim()}
      style={{ aspectRatio: `${PHONE_WIDTH}/${PHONE_HEIGHT}`, ...style }}
      {...props}
    >
      <div className="iphone-mockup-screen" aria-hidden="true">
        {videoSrc && <video className="iphone-mockup-video" src={videoSrc} autoPlay loop muted playsInline preload="metadata" />}
        <div className="iphone-mockup-content">{children}</div>
      </div>
      <svg
        className="iphone-mockup-frame"
        viewBox={`0 0 ${PHONE_WIDTH} ${PHONE_HEIGHT}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse">
            <rect width={PHONE_WIDTH} height={PHONE_HEIGHT} fill="white" />
            <rect
              x={SCREEN.x}
              y={SCREEN.y}
              width={SCREEN.width}
              height={SCREEN.height}
              rx={SCREEN.radius}
              fill="black"
            />
          </mask>
          <linearGradient id={`${maskId}-rim`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#858981" />
            <stop offset=".2" stopColor="#343731" />
            <stop offset=".52" stopColor="#767a71" />
            <stop offset=".78" stopColor="#282a26" />
            <stop offset="1" stopColor="#666a62" />
          </linearGradient>
          <linearGradient id={`${maskId}-glass`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#282a26" />
            <stop offset=".12" stopColor="#121310" />
            <stop offset=".88" stopColor="#11120f" />
            <stop offset="1" stopColor="#292b26" />
          </linearGradient>
        </defs>

        <g mask={`url(#${maskId})`}>
          <path
            d="M2 73C2 32.6832 34.6832 0 75 0H357C397.317 0 430 32.6832 430 73V809C430 849.317 397.317 882 357 882H75C34.6832 882 2 849.317 2 809V73Z"
            fill={`url(#${maskId}-rim)`}
          />
          <path d="M0 171Q0 170 1 170H3V204H1Q0 204 0 203V171Z" fill="#666a62" />
          <path d="M1 234Q1 233 2 233H3.5V300H2Q1 300 1 299V234Z" fill="#777b72" />
          <path d="M1 319Q1 318 2 318H3.5V385H2Q1 385 1 384V319Z" fill="#777b72" />
          <path d="M430 279H432Q433 279 433 280V384Q433 385 432 385H430V279Z" fill="#777b72" />
          <path
            d="M6 74C6 35.3401 37.3401 4 76 4H356C394.66 4 426 35.3401 426 74V808C426 846.66 394.66 878 356 878H76C37.3401 878 6 846.66 6 808V74Z"
            fill={`url(#${maskId}-glass)`}
          />
        </g>

        <path
          d="M154 48.5C154 38.2827 162.283 30 172.5 30H259.5C269.717 30 278 38.2827 278 48.5C278 58.7173 269.717 67 259.5 67H172.5C162.283 67 154 58.7173 154 48.5Z"
          fill="#050605"
        />
        <circle cx="259.5" cy="48.5" r="8" fill="#111827" />
        <circle cx="259.5" cy="48.5" r="3.5" fill="#202c53" />
        <path
          d="M8 74C8 36.4 38.4 6 76 6H356C393.6 6 424 36.4 424 74V808C424 845.6 393.6 876 356 876H76C38.4 876 8 845.6 8 808V74Z"
          stroke="#D5D8D0"
          strokeOpacity=".22"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
