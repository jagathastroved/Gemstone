import { useNavigate } from "react-router-dom";
import "../../styles/GemstoneHomeStyle.css";
import gemstones from "../../assets/gemstones/gemstone-image.png";
import ruby from '../../assets/gemstones/ruby.png';
import whitePeral from '../../assets/gemstones/pearl.png';
import redCoral from '../../assets/gemstones/coral.png';
import emerald from '../../assets/gemstones/emerald.png';
import yellowSapphire from '../../assets/gemstones/yellow-sapphire.png';
import blueSapphire from '../../assets/gemstones/blue-sapphire.png';
import diamond from '../../assets/gemstones/diamond.png';
import hessonite from '../../assets/gemstones/hessonite.png';
import catsEye from '../../assets/gemstones/cats-eye.png';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, } from "../../components/ui/accordion";

const readingCards = [
    {
        title: "Your right gemstone",
        desc: "Know the gemstone your birth chart supports the most."
    },
    {
        title: "Why does this gemstone suit you",
        desc: "See the reason behind the suggestion in simple words."
    },
    {
        title: "4 gemstones to avoid",
        desc: "Learn which gemstones should not be worn."
    },
    {
        title: "Your birth chart snapshot",
        desc: "Lagna, Rashi, Nakshatra, Dasha and more."
    },
    {
        title: "Rashi vs birth chart comparison",
        desc: "Compare simple Rashi suggestions with chart analysis."
    }
];

const gemstonesData = [
    {
        planet: "Sun",
        gem: "Ruby",
        image: ruby,
    },
    {
        planet: "Moon",
        gem: "Pearl",
        image: whitePeral,
    },
    {
        planet: "Mars",
        gem: "Coral",
        image: redCoral,
    },
    {
        planet: "Mercury",
        gem: "Emerald",
        image: emerald,
    },
    {
        planet: "Jupiter",
        gem: "Yellow Sapphire",
        image: yellowSapphire,
    },
    {
        planet: "Venus",
        gem: "Diamond",
        image: diamond,
    },
    {
        planet: "Saturn",
        gem: "Blue Sapphire",
        image: blueSapphire,
    },
    {
        planet: "Rahu",
        gem: "Hessonite",
        image: hessonite,
    },
    {
        planet: "Ketu",
        gem: "Cat's Eye",
        image: catsEye,
    },
];

const users = [
    "You are planning to buy a gemstone",
    "You are already wearing a gemstone",
    "You were told different gemstones by different astrologers",
    "You want a gemstone recommendation by date of birth",
    "You want gemstone suggestions by birth chart",
    "You want to know which gemstone to avoid",
    "You searched 'which gemstone should I wear?'",
    "You want a free gemstone reading before buying"
];

const faqs = [
    {
        question: "Which gemstone should I wear according to my date of birth?",
        answer:
            "A gemstone should not be selected only from your date of birth or Rashi. A proper recommendation requires analyzing your Lagna, planetary positions, house lordships, strengths, and current Dasha periods."
    },
    {
        question: "Is this gemstone calculator really free?",
        answer:
            "Yes. The gemstone reading provides personalized recommendations based on your birth chart along with the reasoning behind the suggested gemstone."
    },
    {
        question: "Which gemstone is best for me based on my birth chart?",
        answer:
            "The best gemstone depends on which planet is most beneficial in your chart. The recommendation varies for every individual and cannot be determined solely from the Moon sign."
    },
    {
        question: "Is this a scientific gemstone recommendation?",
        answer:
            "The recommendation is based on classical Vedic astrology principles such as Lagna, planetary lordships, dignity, aspects, and Dasha analysis."
    },
    {
        question: "How does a gemstone actually work?",
        answer:
            "In Vedic astrology, gemstones are believed to strengthen the energy of their corresponding planets. They are recommended only when that planet is favorable in the birth chart."
    },
    {
        question: "How is this different from a Rashi-based gemstone tool?",
        answer:
            "Rashi-based tools consider only the Moon sign. This calculator evaluates the complete birth chart including Lagna, planetary strengths, aspects, and Dasha periods."
    },
    {
        question: "What is the difference between Lagna and Rashi?",
        answer:
            "Rashi represents your Moon sign, while Lagna is your Ascendant sign determined by your birth time. Lagna changes approximately every two hours and is crucial for accurate gemstone recommendations."
    },
    {
        question: "Which finger and hand should I wear my gemstone on?",
        answer:
            "The finger and hand depend on the gemstone and the planet it represents. These recommendations are generally provided after identifying the correct gemstone."
    },
    {
        question: "Is wearing the wrong gemstone harmful?",
        answer:
            "A gemstone strengthens a planet. If that planet is unfavorable in your chart, wearing its gemstone may amplify unwanted influences instead of providing benefits."
    },
    {
        question: "What if I do not know my exact birth time?",
        answer:
            "An approximate recommendation may still be possible, but exact birth time provides much more accurate Lagna and planetary calculations."
    }
];

const GemstoneHome = () => {
    const navigate = useNavigate();
    return (
        <>
            <div className="bg-[#F8F6F1] text-gray-700 min-h-screen">

                {/* HERO */}
                <section className="hero-section">
                    <div className="max-w-7xl mx-auto px-6">

                        {/* <div className="grid lg:grid-cols-2 gap-16 items-center"> */}
                        <div className="grid lg:grid-cols-[45%_55%] gap-10 items-center">

                            {/* Left Content */}

                            <div>

                                <span className="hero-badge">
                                    ✨ AI-Powered Gemstone Analysis
                                </span>

                                <h1 className="hero-title">
                                    Find The Gemstone Your
                                    <span>Kundli Supports,</span>
                                    <strong>Not Just Your Rashi</strong>
                                </h1>

                                <p className="hero-description">
                                    Get personalized gemstone recommendations based on
                                    your Lagna, Mahadasha, planetary strength and complete
                                    Vedic birth chart analysis.
                                </p>

                                <div className="hero-features">

                                    <div className="feature-pill">
                                        ✓ Free Reading
                                    </div>

                                    <div className="feature-pill">
                                        ✓ No Login Needed
                                    </div>

                                    <div className="feature-pill">
                                        ✓ Full Birth Chart
                                    </div>

                                </div>

                                <button className="hero-btn"
                                    onClick={() => navigate('/onboarding/personal-info')}
                                >
                                    Get Your Free Gemstone Reading
                                </button>

                            </div>

                            {/* Right Side */}

                            <div className="hero-image-wrapper">

                                <div className="hero-glow"></div>

                                <img
                                    src={gemstones}
                                    alt="Gemstones"
                                    className="hero-image"
                                />

                            </div>

                        </div>

                    </div>
                </section>


                <section className="gemstone-analysis-section py-24">
                    <div className="max-w-7xl mx-auto px-6">

                        <div className="grid lg:grid-cols-2 gap-20 items-center">

                            {/* LEFT CONTENT */}

                            <div>
                                <span className="analysis-badge">
                                    FULL CHART ANALYSIS
                                </span>

                                <h2 className="analysis-title">
                                    Get the Correct Gemstone Suggestions,
                                    <span> Not Just Based on Your Rashi</span>
                                </h2>

                                <p className="analysis-intro">
                                    Most online gemstone calculators give a gemstone based only on your
                                    Rashi.
                                </p>

                                <div className="analysis-warning">
                                    <h4>That is not enough.</h4>

                                    <p>
                                        Your Rashi is only one part of your birth chart. A correct
                                        gemstone recommendation should also evaluate your Lagna,
                                        house lords, planetary strength, Dasha periods and all 9 planets.
                                    </p>
                                </div>

                                <p className="analysis-text">
                                    That's why our gemstone recommendations are based on your complete
                                    birth chart and not just your Moon sign.
                                </p>

                                <p className="analysis-text">
                                    You don't just receive a gemstone name — you receive the actual
                                    astrological reason behind the recommendation.
                                </p>

                                <button className="analysis-btn" onClick={() => navigate('/onboarding/personal-info')}>
                                    Get Your Free Gemstone Reading
                                </button>
                            </div>

                            {/* RIGHT VISUAL */}

                            <div className="analysis-card">

                                <div className="analysis-card-header">
                                    <h3 className="analysis-title">What We Analyze</h3>
                                    <p className="analysis-subtitle">40+ Astrological Factors</p>
                                </div>

                                <div className="analysis-grid">

                                    <div className="analysis-item">
                                        <span className="step">01</span>
                                        <h4>Lagna</h4>
                                    </div>

                                    <div className="analysis-item">
                                        <span className="step">02</span>
                                        <h4>House Lords</h4>
                                    </div>

                                    <div className="analysis-item">
                                        <span className="step">03</span>
                                        <h4>Planet Strength</h4>
                                    </div>

                                    <div className="analysis-item">
                                        <span className="step">04</span>
                                        <h4>Dasha</h4>
                                    </div>

                                    <div className="analysis-item">
                                        <span className="step">05</span>
                                        <h4>Aspects</h4>
                                    </div>

                                    <div className="analysis-item">
                                        <span className="step">06</span>
                                        <h4>Yogas</h4>
                                    </div>

                                </div>

                                <div className="analysis-footer">
                                    ✓ Personalized Birth Chart Analysis
                                </div>

                            </div>
                        </div>

                    </div>
                </section>
                {/* WHAT YOUR READING SHOWS */}

                <section className="reading-section py-24">
                    <div className="max-w-7xl mx-auto px-6">

                        <div className="text-center mb-16">
                            <span className="reading-badge">
                                FREE REPORT
                            </span>

                            <h2 className="reading-title">
                                What Your Free Gemstone
                                <br />
                                Reading Shows
                            </h2>

                            <p className="reading-subtitle">
                                Get detailed gemstone recommendations based on your
                                complete birth chart analysis.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-6">

                            {readingCards.map((item, index) => (
                                <div
                                    key={item.title}
                                    className="reading-card"
                                >
                                    <div className="reading-number">
                                        {String(index + 1).padStart(2, "0")}
                                    </div>

                                    <h3 className="reading-card-title">
                                        {item.title}
                                    </h3>

                                    <p className="reading-card-desc">
                                        {item.desc}
                                    </p>
                                </div>
                            ))}

                        </div>

                        <div className="text-center mt-14">
                            <button className="reading-btn" onClick={() => navigate('/onboarding/personal-info')}>
                                Get Your Free Gemstone Reading
                            </button>
                        </div>

                    </div>
                </section>
                <section className="rashi-section">
                    <div className="max-w-7xl mx-auto px-6">

                        <div className="text-center mb-16">
                            <span className="rashi-badge">
                                Traditional Approach
                            </span>

                            <h2 className="rashi-title">
                                Why Your Gemstone Should
                                <br />
                                Not Be Chosen Only By Rashi
                            </h2>

                            <p className="rashi-subtitle">
                                Many gemstone calculators recommend a gemstone
                                solely based on your Moon Sign (Rashi).
                                But astrology is far more complex than that.
                            </p>
                        </div>

                        <div className="gemstone-grid">

                            {gemstonesData.map((item) => (
                                <div
                                    key={item.gem}
                                    className="gemstone-card"
                                >
                                    <div className="gemstone-image-wrapper">
                                        <img
                                            src={item.image}
                                            alt={item.gem}
                                            className="gemstone-image"
                                        />
                                    </div>

                                    <span className="planet-name">
                                        {item.planet}
                                    </span>

                                    <h4 className="gemstone-name">
                                        {item.gem}
                                    </h4>
                                </div>
                            ))}

                        </div>

                        <div className="comparison-card">

                            <div className="comparison-left">
                                <h3>
                                    The Problem With Rashi-Based Suggestions
                                </h3>

                                <p>
                                    Ruby strengthens Sun. Pearl strengthens Moon.
                                    Blue Sapphire strengthens Saturn.
                                </p>

                                <p>
                                    But before wearing any gemstone,
                                    you must know whether that planet is
                                    favorable in your birth chart.
                                </p>
                            </div>

                            <div className="comparison-right">

                                <div className="comparison-highlight">
                                    ✦ Same Rashi
                                </div>

                                <div className="comparison-arrow">
                                    ↓
                                </div>

                                <div className="comparison-highlight secondary">
                                    Different Lagna
                                </div>

                                <div className="comparison-arrow">
                                    ↓
                                </div>

                                <div className="comparison-result">
                                    Different Gemstone Recommendation
                                </div>

                            </div>

                        </div>

                    </div>
                </section>

                <section className="planet-section">
                    <div className="max-w-7xl mx-auto px-6">

                        <div className="planet-card">

                            <div className="planet-header">
                                <span className="planet-badge">
                                    Gemstone Logic
                                </span>

                                <h2 className="planet-title">
                                    Should That Planet Be
                                    Strengthened In Your Chart?
                                </h2>

                                <p className="planet-subtitle">
                                    Every gemstone strengthens a planet.
                                    But not every planet should be strengthened.
                                </p>
                            </div>

                            <div className="planet-grid">

                                <div className="planet-left">

                                    <div className="planet-item">
                                        <span className="planet-number">01</span>
                                        <div>
                                            <h4>Every Gemstone Represents a Planet</h4>
                                            <p>
                                                Ruby strengthens Sun, Pearl strengthens Moon,
                                                Blue Sapphire strengthens Saturn and so on.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="planet-item">
                                        <span className="planet-number">02</span>
                                        <div>
                                            <h4>Check Planetary Support</h4>
                                            <p>
                                                Before wearing a gemstone,
                                                determine whether that planet
                                                supports your birth chart.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="planet-item">
                                        <span className="planet-number">03</span>
                                        <div>
                                            <h4>Benefic Planets</h4>
                                            <p>
                                                If the planet is favorable,
                                                strengthening it can enhance
                                                positive results.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="planet-item">
                                        <span className="planet-number">04</span>
                                        <div>
                                            <h4>Malefic Planets</h4>
                                            <p>
                                                If the planet creates challenges,
                                                strengthening it may increase
                                                those effects.
                                            </p>
                                        </div>
                                    </div>

                                </div>

                                <div className="planet-right">

                                    <div className="insight-card">

                                        <div className="insight-badge">
                                            Astrology Insight
                                        </div>

                                        <h3>
                                            Why Two People Need Different Gemstones
                                        </h3>

                                        <p>
                                            Two people with the same Rashi may receive completely
                                            different gemstone recommendations because gemstone
                                            suitability depends on the entire birth chart.
                                        </p>

                                        <div className="insight-divider"></div>

                                        <div className="insight-points">

                                            <div className="insight-point">
                                                <span>✦</span>
                                                <p>Lagna determines planetary lordships</p>
                                            </div>

                                            <div className="insight-point">
                                                <span>✦</span>
                                                <p>Dasha activates specific planetary energies</p>
                                            </div>

                                            <div className="insight-point">
                                                <span>✦</span>
                                                <p>Planetary strength changes gemstone suitability</p>
                                            </div>

                                        </div>

                                        <div className="insight-footer">
                                            Lagna + Dasha + Full Birth Chart decide whether
                                            a gemstone should be worn or avoided.
                                        </div>

                                    </div>

                                </div>
                            </div>

                        </div>

                    </div>
                </section>
                <section className="how-it-works-section py-24">
                    <div className="max-w-7xl mx-auto px-6">

                        <div className="text-center mb-20">
                            <span className="inline-block px-5 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium mb-5">
                                ✦ Advanced Astrology Analysis
                            </span>

                            <h2 className="text-5xl md:text-6xl font-bold text-white">
                                How The Gemstone
                                <br />
                                Suggestion Works
                            </h2>

                            <p className="text-white/80 max-w-4xl mx-auto mt-6 leading-8">
                                Every recommendation is based on a detailed astrological evaluation
                                across all 9 planets, ensuring your gemstone truly supports your chart.
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-4 gap-6 relative">

                            <div className="process-line"></div>

                            <div className="process-card">
                                <div className="process-number">01</div>
                                <h3>Lordship</h3>
                                <p>
                                    Checks which houses the planet rules from your Lagna and
                                    whether it acts as benefic or malefic.
                                </p>
                            </div>

                            <div className="process-card">
                                <div className="process-number">02</div>
                                <h3>Dignity</h3>
                                <p>
                                    Evaluates exaltation, debilitation, own sign, friend sign
                                    and enemy sign placement.
                                </p>
                            </div>

                            <div className="process-card">
                                <div className="process-number">03</div>
                                <h3>Aspects</h3>
                                <p>
                                    Measures planetary influences and how other planets modify
                                    its effects.
                                </p>
                            </div>

                            <div className="process-card">
                                <div className="process-number">04</div>
                                <h3>Dasha</h3>
                                <p>
                                    Analyzes your active Mahadasha and Antardasha periods to
                                    determine timing relevance.
                                </p>
                            </div>

                        </div>

                        <div className="mt-16 text-center">
                            <div className="result-box">
                                <h3>40+ Astrological Factors</h3>
                                <p>
                                    Evaluated across all 9 planets before generating a gemstone recommendation.
                                </p>
                            </div>
                        </div>

                    </div>
                </section>

                <section className="lagna-section">
                    <div className="lagna-container">

                        <div className="lagna-card">

                            <div className="lagna-content">

                                <span className="lagna-badge">
                                    Why Lagna Matters
                                </span>

                                <h2 className="lagna-title">
                                    Why Lagna Matters The Most
                                    <br />
                                    For Gemstone Recommendation
                                </h2>

                                <p className="lagna-text">
                                    Your <strong>Rashi</strong> is your Moon sign.
                                    Your <strong>Lagna</strong> is your Ascendant.
                                    It changes roughly every 2 hours, which is why
                                    your exact birth time becomes extremely important.
                                </p>

                                <p className="lagna-text">
                                    Two people born on the same day in the same city
                                    may still receive completely different gemstone
                                    recommendations because their Lagna can change
                                    within a few hours.
                                </p>

                                <div className="lagna-highlight">
                                    <span className="lagna-highlight-icon">
                                        ✦
                                    </span>

                                    <p>
                                        Vedic gemstone recommendations should always
                                        be based on your complete birth chart,
                                        not only your Rashi.
                                    </p>
                                </div>

                                <button className="lagna-btn" onClick={() => navigate('/onboarding/personal-info')}>
                                    Get Your Free Gemstone Reading
                                </button>

                            </div>

                            <div className="lagna-glow lagna-glow-1"></div>
                            <div className="lagna-glow lagna-glow-2"></div>

                        </div>

                    </div>
                </section>

                <section className="who-section">
                    <div className="container">

                        <div className="section-header">
                            <span className="section-badge">
                                Perfect For
                            </span>

                            <h2 className="section-title">
                                Who Should Use This
                                <br />
                                Find My Gemstone Calculator?
                            </h2>

                            <p className="section-description">
                                Whether you're buying your first gemstone or already wearing one,
                                this analysis helps you make the right decision based on your birth chart.
                            </p>
                        </div>

                        <div className="user-grid">

                            {users.map((item) => (
                                <div
                                    key={item}
                                    className="user-card"
                                >
                                    <div className="user-icon">
                                        ✓
                                    </div>

                                    <p>{item}</p>
                                </div>
                            ))}

                        </div>

                        <div className="cta-card">

                            <h3>
                                Get Personalized Gemstone Guidance
                            </h3>

                            <p>
                                Discover which gemstone truly supports your Lagna,
                                Dasha and complete birth chart before investing in one.
                            </p>

                            <button className="gem-btn" onClick={() => navigate('/onboarding/personal-info')}>
                                Get Your Free Gemstone Reading
                            </button>

                        </div>

                    </div>
                </section>
                <section className="faq-section py-24">
                    <div className="max-w-5xl mx-auto px-6">

                        <div className="text-center mb-14">
                            <span className="faq-badge">
                                FAQ
                            </span>

                            <h2 className="faq-title">
                                Frequently Asked Questions
                            </h2>

                            <p className="faq-subtitle">
                                Everything you need to know about gemstone
                                recommendations and birth chart analysis.
                            </p>
                        </div>

                        <div className="faq-container">

                            <Accordion
                                type="single"
                                collapsible
                                className="w-full"
                            >
                                {faqs.map((faq, index) => (
                                    <AccordionItem
                                        key={index}
                                        value={`item-${index}`}
                                        className="faq-item"
                                    >
                                        <AccordionTrigger className="faq-question">
                                            {faq.question}
                                        </AccordionTrigger>

                                        <AccordionContent className="faq-answer">
                                            {faq.answer}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>

                        </div>

                    </div>
                </section>
            </div>
        </>

    );
};

export default GemstoneHome;