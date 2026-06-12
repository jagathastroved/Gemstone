import { useNavigate } from "react-router-dom";
import "../../styles/kundaliStyle.css";

export function ReportKundli() {
  const navigate = useNavigate();

  const kundliData = [
    { label: "Lagna", value: "Libra", sub: "Tula" },
    { label: "Moon Sign", value: "Virgo", sub: "Kanya" },
    { label: "Nakshatra", value: "Chitra" },
    { label: "Nakshatra Lord", value: "Mangala" },
    { label: "Lagna Lord", value: "Shukra" },
  ];

  return (
    <div className="page">

      {/* HEADER */}
      <div className="header">
        <div className="badge">✨ Kundli Report</div>
        <h1>Your Astrological Snapshot</h1>
        <p>Everything important at a glance</p>
      </div>

      {/* MAIN GRID */}
      <div className="grid">

        {/* LEFT */}
        <div className="card left">

          <h3>Birth Details</h3>

          <div className="list">
            {kundliData.map((item) => (
              <div className="row" key={item.label}>
                <div className="label">{item.label}</div>

                <div className="valueBox">
                  <div className="value">{item.value}</div>
                  {item.sub && <div className="sub">{item.sub}</div>}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* RIGHT */}
        <div className="right">

          {/* DASHA */}
          <div className="card smallCard">

            <h3>Planetary Period</h3>

            <div className="dasha">
              <div>
                <div className="small">Mahadasha</div>
                <div className="big">Shani</div>
                <div className="muted">2020–2039</div>
              </div>

              <div className="line"></div>

              <div>
                <div className="small">Antardasha</div>
                <div className="big">Ketu</div>
                <div className="muted">2025–2027</div>
              </div>
            </div>

          </div>

          {/* GEM */}
          <div className="card smallCard">

            <h3>Gemstone Status</h3>

            <div className="gemRow">
              <span className="dot green"></span> Recommended (3)
            </div>

            <div className="gemRow">
              <span className="dot orange"></span> Timing (1)
            </div>

            <div className="gemRow">
              <span className="dot red"></span> Avoid (5)
            </div>

          </div>

          {/* CTA */}
          <button
            className="cta"
            onClick={() => navigate("/report/primary-gem")}
          >
            See Gemstone →
          </button>

        </div>

      </div>

    </div>
  );
}