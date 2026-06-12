import "../../styles/physicalStyle.css";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import Slider from "@mui/material/Slider";

export function Physical() {
  const { state, updateState } = useApp();
  const navigate = useNavigate();

  const ratti = (state.weight / 12).toFixed(1);

  return (
    <div className="physical-container animate-stepIn">
      <button
        onClick={() => navigate(-1)}
        className="physical-back-btn"
      >
        ← Back
      </button>

      <h1 className="physical-title">
        Physical Details
      </h1>

      <p className="physical-description">
        Used to calculate the ideal gemstone weight
        (Ratti) for you.
      </p>

      <div className="physical-field">
        <label className="physical-label">
          Body Weight
        </label>

        <div className="weight-display">
          <input
            type="number"
            value={state.weight || ""}
            onChange={(e) =>
              updateState({
                weight: Number(e.target.value) || 0,
              })
            }
            className="weight-input-display"
          />
          <span className="weight-unit">kg</span>
        </div>

        <div className="slider-wrapper">
          <Slider
            value={state.weight}
            min={30}
            max={200}
            onChange={(_, value) =>
              updateState({
                weight: value as number,
              })
            }
            sx={{
              color: "#6868F9",
              height: 6,

              "& .MuiSlider-thumb": {
                width: 22,
                height: 22,
                backgroundColor: "#F4742E",
                boxShadow:
                  "0 4px 12px rgba(244,116,46,.35)",
              },

              "& .MuiSlider-track": {
                border: "none",
              },

              "& .MuiSlider-rail": {
                backgroundColor: "#E5E7EB",
                opacity: 1,
              },
            }}
          />
        </div>
      </div>

      <div className="ratti-card">

        <div className="ratti-result">
          Suggested: {ratti} Ratti
        </div>
      </div>

      <button
        onClick={() => navigate("/loading")}
        className="physical-continue-btn"
      >
        Generate My Gemstone Report ✨
      </button>
    </div>
  );
}