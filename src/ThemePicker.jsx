
import React from "react";

function logoMatrix(hex) {
  const rgb = [1, 3, 5].map(
    i => parseInt(hex.slice(i, i + 2), 16) / 255
  );

  return [
    0, 0, 0, 0, rgb[0],
    0, 0, 0, 0, rgb[1],
    0, 0, 0, 0, rgb[2],
    -1, 0, 0, 1, 0
  ].join(" ");
}

export default function ThemePicker() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      className="cm-logo-filters"
    >
      <defs>
        <filter
          id="cm-logo-color"
          colorInterpolationFilters="sRGB"
        >
          <feColorMatrix
            type="matrix"
            values={logoMatrix("#7040a0")}
          />
        </filter>

        <filter
          id="cm-logo-light"
          colorInterpolationFilters="sRGB"
        >
          <feColorMatrix
            type="matrix"
            values={logoMatrix("#d9bbff")}
          />
        </filter>
      </defs>
    </svg>
  );
}
