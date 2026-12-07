export default function CoreMark({ className = "" }) {
  const outer = [
    [300, 164],
    [429, 258],
    [380, 411],
    [220, 411],
    [171, 258],
  ];
  const inner = [
    [300, 224],
    [373, 277],
    [345, 362],
    [255, 362],
    [227, 277],
  ];
  const centre = [300, 300];

  const facets = [];
  for (let i = 0; i < 5; i += 1) {
    const next = (i + 1) % 5;
    facets.push([outer[i], outer[next], inner[i]]);
    facets.push([inner[i], outer[next], inner[next]]);
    facets.push([inner[i], inner[next], centre]);
  }
  const palette = ["#15171b", "#202329", "#30343c", "#3f4653", "#5b6474"];

  return (
    <svg
      viewBox="0 0 600 600"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="core-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#17191e" stopOpacity="0.2" />
          <stop offset="55%" stopColor="#17191e" stopOpacity="0.055" />
          <stop offset="100%" stopColor="#17191e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="orbit-fade" x1="0" x2="1">
          <stop offset="0%" stopColor="#17191e" stopOpacity="0.02" />
          <stop offset="45%" stopColor="#17191e" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#17191e" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <circle cx="300" cy="300" r="250" fill="url(#core-shadow)" />

      <g fill="none" stroke="url(#orbit-fade)" strokeWidth="1.4">
        <ellipse cx="300" cy="300" rx="235" ry="86" transform="rotate(-18 300 300)" />
        <ellipse cx="300" cy="300" rx="214" ry="120" transform="rotate(58 300 300)" />
        <ellipse cx="300" cy="300" rx="248" ry="170" transform="rotate(112 300 300)" />
      </g>

      <g stroke="#17191e" strokeOpacity="0.16" strokeWidth="1">
        <path d="M300 300 128 246M300 300 380 94M300 300 486 336M300 300 254 492M300 300 126 386" />
      </g>

      <g stroke="#0d0e11" strokeOpacity="0.72" strokeWidth="1.3" strokeLinejoin="round">
        {facets.map((facet, index) => (
          <polygon
            key={index}
            points={facet.map((p) => p.join(",")).join(" ")}
            fill={palette[index % palette.length]}
            fillOpacity={index % 3 === 0 ? 0.98 : 0.9}
          />
        ))}
      </g>

      <g fill="#8ea9ff">
        <circle cx="128" cy="246" r="4.5" />
        <circle cx="486" cy="336" r="3.3" />
        <circle cx="254" cy="492" r="3.3" />
      </g>
      <g fill="#17191e">
        <circle cx="380" cy="94" r="3.2" />
        <circle cx="126" cy="386" r="3.2" />
      </g>

      <ellipse
        cx="300"
        cy="466"
        rx="118"
        ry="15"
        fill="#17191e"
        fillOpacity="0.07"
      />
    </svg>
  );
}
