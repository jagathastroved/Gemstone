import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import "../../styles/loadingStyle.css";

const PIPES = [
  {
    id: 1,
    label: "Lagna & House Lordships",
    description: "Calculating ascendant and planetary rulerships"
  },
  {
    id: 2,
    label: "Dignity & Aspects",
    description: "Evaluating planetary strengths and influences"
  },
  {
    id: 3,
    label: "Anukula Classification",
    description: "Determining favorable planetary combinations"
  },
  {
    id: 4,
    label: "Dasha Mapping",
    description: "Timing which gems matter right now"
  },
  {
    id: 5,
    label: "Gem Scoring",
    description: "Ranking gemstones for maximum benefit"
  }
];

export function LoadingPage() {
  const { state, updateState } = useApp();
  const navigate = useNavigate();

  const totalSteps = PIPES.length;

  useEffect(() => {
    let currentStep = 0;

    updateState({ loadStep: currentStep });

    const interval = setInterval(() => {
      currentStep += 1;

      updateState({
        loadStep: currentStep
      });

      if (currentStep >= totalSteps) {
        clearInterval(interval);
      }
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (state.loadStep >= totalSteps) {
      setTimeout(() => {
        navigate("/report/kundli");
      }, 800);
    }
  }, [state.loadStep]);

  const pct = Math.round(
    (Math.min(state.loadStep, totalSteps) / totalSteps) * 100
  );

  const dash = 339.3 * (1 - pct / 100);

  return (
    <div className="loading-container">
      <div className="user-info">
        <span>{state.name || "Your"}</span>
        <span className="divider">—</span>
        <span>{state.city || state.country || "India"}</span>
      </div>

      <div className="progress-circle-wrapper">
        <svg
          className="circle-svg"
          width="120"
          height="120"
          viewBox="0 0 120 120"
        >
          <circle
            className="circle-bg"
            cx="60"
            cy="60"
            r="54"
          />

          <circle
            className="circle-progress"
            cx="60"
            cy="60"
            r="54"
            strokeDasharray="339.3"
            strokeDashoffset={dash}
          />
        </svg>

        <div className="progress-center">
          {Math.min(state.loadStep, PIPES.length)}
          <span className="progress-total">
            /{PIPES.length}
          </span>
        </div>
      </div>

      <h2 className="loading-title">
        Reading your planetary blueprint
      </h2>

      <p className="loading-subtitle">
        Analysing 40+ astrological factors...
      </p>

      <div className="loading-steps">
        {PIPES.map((item, index) => {
          const done = index < state.loadStep;
          const active = index === state.loadStep;

          return (
            <div
              key={item.id}
              className={`loading-step ${done
                ? "done"
                : active
                  ? "active"
                  : ""
                }`}
            >
              <div className="step-icon">
                {done ? "✓" : active ? "◉" : ""}
              </div>

              <div>
                <div className="step-title">
                  {item.label}
                </div>

                <div className="step-description">
                  {item.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}