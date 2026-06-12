import "../../styles/birthPlaceStyle.css";
import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { getCountries, searchCities } from "../../service/locationService";
import { Input } from "../../components/ui/input";

export function BirthPlace() {
  const navigate = useNavigate();
  const { state, updateState } = useApp();

  const [countries, setCountries] = useState<string[]>([]);
  const [cityOptions, setCityOptions] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadCountries = async () => {
      try {
        const data = await getCountries();
        setCountries(data);
      } catch (error) {
        console.error("Failed to load countries", error);
      }
    };

    loadCountries();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleCitySearch = async (value: string) => {
    updateState({ city: value });

    if (value.length < 2) {
      setShowDropdown(false);
      setCityOptions([]);
      return;
    }

    setLoading(true);
    setShowDropdown(true);

    try {
      const results = await searchCities(
        value,
        state.country || undefined
      );

      setCityOptions(results);
    } catch (error) {
      console.error("City search failed", error);
      setCityOptions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = () => {
    if (!state.country) {
      alert("Please select your country");
      return;
    }

    if (!state.city) {
      alert("Please select your birth city");
      return;
    }

    navigate("/onboarding/physical");
  };

  return (
    <div className="birthplace-container animate-stepIn">
      <button
        onClick={() => navigate(-1)}
        className="back-btn"
      >
        ← Back
      </button>

      <h1 className="page-title">Place of Birth</h1>

      <p className="page-description">
        Your birth location determines planetary house placements.
      </p>

      {/* Country */}
      <div className="field-group">
        <label className="field-label">
          Country
        </label>

        <div className="select-wrapper">
          <select
            value={state.country}
            onChange={(e) =>
              updateState({
                country: e.target.value,
                city: "",
              })
            }
            className="country-select"
          >
            <option value="">
              Select Country
            </option>

            {countries.map((country) => (
              <option
                key={country}
                value={country}
              >
                {country}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* City */}
      <div
        className="field-group"
        ref={dropdownRef}
      >
        <label className="field-label">
          City
        </label>

        <div className="city-search-wrapper">
          <Input
            className="birth-place-input"
            type="text"
            value={state.city}
            placeholder="Search your city..."
            onChange={(e: any) => handleCitySearch(e.target.value)}
          />
          {showDropdown && (
            <div className="city-dropdown">
              {loading ? (
                <div className="city-loading">
                  Searching...
                </div>
              ) : cityOptions.length === 0 ? (
                <div className="city-empty">
                  No cities found
                </div>
              ) : (
                cityOptions.map((city) => (
                  <div
                    key={`${city.name}-${city.country}`}
                    className="city-item"
                    onClick={() => {
                      updateState({
                        city: city.name,
                      });

                      setShowDropdown(false);
                    }}
                  >
                    {city.name}, {city.country}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <button
        onClick={handleContinue}
        className="continue-btn"
      >
        Continue →
      </button>
    </div>
  );
}