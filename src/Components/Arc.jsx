import "./Arc.css";
import ArcCanvas from "./ArcCanvas";

// the gradient underline from the PHS logo, bent into an arc
const path = "M0 391 A1500 1500 0 0 1 1600 391";

// Goes inside an .arc-stage section: the section supplies the grid and the cursor reaction
function Arc() {
  return (
    <div className="arc" aria-hidden="true">
      <svg viewBox="0 0 1600 480" fill="none">
        <defs>
          <linearGradient id="arc-gradient" gradientUnits="userSpaceOnUse" x1="200" y1="0" x2="1400" y2="0">
            <stop offset="0" stopColor="#1273BA" />
            <stop offset="1" stopColor="#6FC3E3" />
          </linearGradient>
          <filter id="arc-glow-wide" filterUnits="userSpaceOnUse" x="0" y="0" width="1600" height="480">
            <feGaussianBlur stdDeviation="38" />
          </filter>
          <filter id="arc-glow-near" filterUnits="userSpaceOnUse" x="0" y="0" width="1600" height="480">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        <g stroke="url(#arc-gradient)">
          <path d={path} strokeWidth="80" opacity="0.5" filter="url(#arc-glow-wide)" />
          <path d={path} strokeWidth="12" opacity="0.7" filter="url(#arc-glow-near)" />
        </g>
      </svg>
      <ArcCanvas />
    </div>
  );
}

export default Arc;
