import "./DarkMode.css";
import React, { useEffect, useState } from "react";
import moon from "./moon.svg";
import sun from "./sun.svg";

const Darkmode = () => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("selectedTheme", newTheme);
  };

  useEffect(() => {
    const selectedTheme = localStorage.getItem("selectedTheme");

    if (selectedTheme) {
      setTheme(selectedTheme);
    }
  }, []);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="dark_mode">
      <input
        type="checkbox"
        className="dark_mode_input"
        id="darkmode-toggle"
        onChange={toggleTheme}
        checked={theme === "dark"}
      />

      <label className="dark_mode_label" htmlFor="darkmode-toggle">
        {theme === "light" ? (
          <img src={sun} alt="sun" width={30} />
        ) : (
          <img src={moon} alt="moon" width={30} />
        )}
      </label>
    </div>
  );
};

export default Darkmode;
