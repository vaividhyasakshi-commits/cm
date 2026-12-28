
import React, { useEffect, useState } from "react";

const themes = [
  {
    id: "green",
    name: "Emerald Green",
    main: "#126657",
    deep: "#0c4a40",
    pale: "#f3f7f5",
    line: "#dce6e1",
    light: "#a8e0cc",
    footer: "#10251f"
  },
  {
    id: "blue",
    name: "Royal Blue",
    main: "#2459a6",
    deep: "#173c78",
    pale: "#f1f5fc",
    line: "#d8e4f5",
    light: "#b5d2ff",
    footer: "#101f38"
  },
  {
    id: "red",
    name: "Premium Red",
    main: "#b42332",
    deep: "#821b27",
    pale: "#fcf2f3",
    line: "#efd7db",
    light: "#ffb5be",
    footer: "#351419"
  },
  {
    id: "orange",
    name: "Burnt Orange",
    main: "#c45113",
    deep: "#92390e",
    pale: "#fff5ed",
    line: "#f3dfce",
    light: "#ffc39e",
    footer: "#382014"
  },
  {
    id: "pink",
    name: "Elegant Pink",
    main: "#b83280",
    deep: "#85205c",
    pale: "#fcf1f7",
    line: "#efd8e6",
    light: "#ffc1e4",
    footer: "#321426"
  },
  {
    id: "purple",
    name: "Royal Purple",
    main: "#7040a0",
    deep: "#4f287b",
    pale: "#f6f2fc",
    line: "#e5d9f2",
    light: "#d9bbff",
    footer: "#271638"
  },
  {
    id: "gold",
    name: "Luxury Gold",
    main: "#97701e",
    deep: "#6e5015",
    pale: "#faf7ef",
    line: "#e9e1ca",
    light: "#f5d98c",
    footer: "#302513"
  }
];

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
  const [selected, setSelected] = useState(() => {
    try {
      return localStorage.getItem("cm-theme") || "green";
    } catch {
      return "green";
    }
  });

  const [open, setOpen] = useState(false);

  const theme =
    themes.find(t => t.id === selected) || themes[0];

  useEffect(() => {
    const root = document.documentElement;

    root.style.setProperty("--navy", theme.main);
    root.style.setProperty("--navy-deep", theme.deep);
    root.style.setProperty("--pale", theme.pale);
    root.style.setProperty("--line", theme.line);
    root.style.setProperty("--cm-light", theme.light);
    root.style.setProperty("--cm-footer", theme.footer);

    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme.main);

    try {
      localStorage.setItem("cm-theme", theme.id);
    } catch {}
  }, [theme]);

  useEffect(() => {
    const close = e => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <>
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
              values={logoMatrix(theme.main)}
            />
          </filter>

          <filter
            id="cm-logo-light"
            colorInterpolationFilters="sRGB"
          >
            <feColorMatrix
              type="matrix"
              values={logoMatrix(theme.light)}
            />
          </filter>
        </defs>
      </svg>

      <div className="cm-theme-picker">

        {open && (
          <section
            className="cm-theme-panel"
            id="cm-theme-options"
            aria-label="Website colour options"
          >
            <div className="cm-theme-header">
              <div>
                <strong>Website Colours</strong>
                <p>Choose your preferred theme</p>
              </div>

              <button
                type="button"
                className="cm-theme-close"
                aria-label="Close colour options"
                onClick={() => setOpen(false)}
              >
                &times;
              </button>
            </div>

            <div className="cm-theme-list">
              {themes.map(item => (
                <button
                  type="button"
                  key={item.id}
                  aria-pressed={item.id === theme.id}
                  className={
                    "cm-theme-option" +
                    (item.id === theme.id ? " selected" : "")
                  }
                  onClick={() => setSelected(item.id)}
                >
                  <span
                    className="cm-theme-swatch"
                    style={{ background: item.main }}
                  />
                  <span>{item.name}</span>
                  {item.id === theme.id && <b>✓</b>}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="cm-theme-reset"
              onClick={() => setSelected("green")}
            >
              Reset to original
            </button>

          </section>
        )}

        <button
          type="button"
          className="cm-theme-trigger"
          aria-expanded={open}
          aria-controls={open ? "cm-theme-options" : undefined}
          onClick={() => setOpen(!open)}
        >
          <span className="cm-theme-current" />
          Change Theme
          <span>{open ? "−" : "+"}</span>
        </button>

      </div>
    </>
  );
}
