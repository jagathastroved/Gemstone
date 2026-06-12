import React from "react";

export type OnboardingStepContent = {
    title: string;
    desc: React.ReactNode;
    gemColor?: "emerald" | "blue" | "gold";
};

export const ONBOARDING_STEPS: Record<number, OnboardingStepContent> = {
    1: {
        title: "BEFORE YOU BEGIN",
        desc: (
            <div className="flex flex-col mt-5 text-left">
                <p>A few things to know.</p>

                <p>🕐 <b>Takes 2 minutes</b></p>
                <p>
                    Six short questions. No accounts, no emails required upfront.
                </p>

                <p>🔒 <b>Your data is private</b></p>
                <p>
                    Birth details are used only to compute your chart. We don’t sell or share them.
                </p>

                <p>📋 <b>Have these ready</b></p>
                <p>
                    Date, time, and city of birth. An approximate time still gives partial results.
                </p>
            </div>
        ),
        gemColor: "emerald",
    },

    2: {
        title: "WHY THIS MATTERS",
        desc: (
            <div className="flex flex-col gap-4 text-left">
                <p>Your birth date determines your Nakshatra.</p>

                <p>
                    The Moon’s position in your birth Nakshatra sets the starting point of
                    your entire 120-year Vimshottari Dasha cycle — the master timeline of your life.
                </p>

                <p className="italic font-medium text-white/90">
                    “Two people born a day apart can have completely different gem prescriptions.”
                </p>
            </div>
        ),
        gemColor: "blue",
    },

    3: {
        title: "YOUR LAGNA WINDOW",
        desc: (
            <div className="flex flex-col gap-4 text-left">
                <p>Your Lagna changes every 2 hours.</p>

                <p>
                    Your Ascendant determines which planets are benefic and malefic for you.
                </p>

                <p className="italic font-medium text-white/90">
                    “Twins born 3 hours apart can have completely opposite gem prescriptions.”
                </p>
            </div>
        ),
        gemColor: "gold",
    },

    4: {
        title: "PRECISION MATTERS",
        desc: (
            <div className="flex flex-col gap-4 text-left">
                <p>50 km can shift your Lagna by a degree.</p>

                <p>
                    We convert your birth city into exact latitude and longitude for accuracy.
                </p>
            </div>
        ),
        gemColor: "emerald",
    },

    5: {
        title: "OPTIONAL BUT PRECISE",
        desc: (
            <div className="flex flex-col gap-4 text-left">
                <p>Your weight determines Ratti.</p>

                <p>
                    Formula: body weight (kg) ÷ 12 = minimum Ratti for gemstone strength.
                </p>
            </div>
        ),
        gemColor: "blue",
    },
};