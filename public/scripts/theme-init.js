(() => {
  try {
    const root = document.documentElement;
    const defaultTheme = "system";

    // Set defaults from config
    const config = {
      brand: "blue",
      accent: "blue",
      neutral: "slate",
      solid: "slate",
      "solid-style": "soft",
      border: "slate",
      surface: "slate",
      transition: "default",
      scaling: "100%",
      "viz-style": "default",
    };

    // Apply default values
    for (const [key, value] of Object.entries(config)) {
      root.setAttribute(`data-${key}`, value);
    }

    // Resolve theme
    const resolveTheme = (themeValue) => {
      if (!themeValue || themeValue === "system") {
        return window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
      }
      return themeValue;
    };

    // Apply saved theme
    const savedTheme = localStorage.getItem("data-theme");
    const resolvedTheme = resolveTheme(savedTheme);
    root.setAttribute("data-theme", resolvedTheme);

    // Apply any saved style overrides
    const styleKeys = Object.keys(config);
    for (const key of styleKeys) {
      const value = localStorage.getItem(`data-${key}`);
      if (value) {
        root.setAttribute(`data-${key}`, value);
      }
    }
  } catch (e) {
    console.error("Failed to initialize theme:", e);
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
