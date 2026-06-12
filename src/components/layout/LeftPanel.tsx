import React from 'react';
import '../../../src/styles/leftPanelStyle.css';

interface LeftPanelProps {
  title: React.ReactNode;
  desc: React.ReactNode;
  gemColor?: 'emerald' | 'blue' | 'gold';
}

export function LeftPanel({
  title,
  desc,
  gemColor = 'emerald',
}: LeftPanelProps) {
  const gemStyle =
    gemColor === 'blue'
      ? 'radial-gradient(circle at 35% 35%, #93c5fd, #3b82f6 40%, #1e40af)'
      : gemColor === 'gold'
        ? 'radial-gradient(circle at 35% 35%, #fde68a, #f59e0b 40%, #b45309)'
        : 'radial-gradient(circle at 35% 35%, #5fe6a8, #1FBF75 40%, #0a6e45 80%, #054730)';

  const stars = Array.from({ length: 20 }).map((_, i) => {
    const size = Math.random() * 2 + 1;
    const x = Math.random() * 100;
    const y = Math.random() * 100;

    return (
      <div
        key={i}
        className="star"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          left: `${x}%`,
          top: `${y}%`,
        }}
      />
    );
  });

  return (
    <div className="left-panel">
      <div className="left-panel-stars">{stars}</div>

      <div className="left-panel-content">
        <div className="astro-badge">
          <span className="badge-dot"></span>
          AstroVed AI
        </div>

        <div
          className="left-panel-gem"
          style={{ background: gemStyle }}
        >
          <div className="gem-facets"></div>
        </div>

        <h2 className="left-panel-title">{title}</h2>

        <div className="left-panel-desc">{desc}</div>
      </div>
    </div>
  );
}