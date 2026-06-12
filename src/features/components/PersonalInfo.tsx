import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import '../../styles/persnol-intoStyle.css';
import { Input } from '../../components/ui/input';

export function PersonalInfo() {
  const { state, updateState } = useApp();
  const navigate = useNavigate();

  const handleNext = () => {
    if (!state.name.trim()) {
      alert('Please Enter Your Name');
      return;
    }
    if (!state.gender) {
      alert('Please Select a Gender');
      return;
    }

    navigate('/onboarding/birth-details');
  };

  const genders = ['Male', 'Female', 'Other'];

  return (
    <div className="personal-info-container">
      <div>
        <h1 className="page-title">Personal Information</h1>

        <p className="page-description">
          Tell us about yourself to begin your gemstone analysis.
        </p>
      </div>

      <div className="form-section">
        <div className="field-group">
          <label className="field-label">Full Name</label>

          <Input
            type="text"
            placeholder="Enter your full name"
            className="focus-visible:ring-[#6868F9]"
            value={state.name}
            onChange={(e) =>
              updateState({ name: e.target.value })
            }
          />

        </div>

        <div className="field-group">
          <label className="field-label">Gender</label>

          <div className="gender-grid">
            {genders.map((gender) => (
              <button
                key={gender}
                type="button"
                onClick={() =>
                  updateState({ gender })
                }
                className={`gender-btn ${state.gender === gender
                  ? 'active'
                  : ''
                  }`}
              >
                {gender}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={handleNext}
        className="continue-btn"
      >
        Continue →
      </button>
    </div>
  );
}