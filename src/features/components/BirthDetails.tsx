import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import "../../styles/birthDetailsStyle.css";
import { Input } from "../../components/ui/input";

export function BirthDetails() {
  const { state, updateState } = useApp();
  const navigate = useNavigate();

  const handleNext = () => {
    if (!state.dob) {
      alert("Please select your Date of Birth");
      return;
    }

    if (!state.tob) {
      alert("Please select your Time of Birth");
      return;
    }

    navigate("/onboarding/birth-place");
  };

  return (
    <div className="birth-details-container animate-stepIn">
      <button
        onClick={() => navigate(-1)}
        className="birth-back-btn"
      >
        ← Back
      </button>

      <div className="birth-content">
        <h1 className="birth-title">Birth Details</h1>

        <p className="birth-description">
          Precise birth details ensure accurate astrological calculations.
        </p>

        <div className="birth-field">
          <label className="birth-label">
            Date of Birth
          </label>

          <Input
            type="date"
            value={state.dob}
            onChange={(e) =>
              updateState({ dob: e.target.value })
            }
            className="birth-input"
          />
        </div>

        <div className="birth-field">
          <label className="birth-label">
            Time of Birth
          </label>

          <input
            type="time"
            value={state.tob}
            onChange={(e) =>
              updateState({ tob: e.target.value })
            }
            className="birth-input"
          />

          <p className="birth-hint">
            If unknown, use an approximate time
            (sunrise or noon).
          </p>
        </div>
      </div>

      <button
        onClick={handleNext}
        className="birth-continue-btn"
      >
        Continue →
      </button>
    </div>
  );
}