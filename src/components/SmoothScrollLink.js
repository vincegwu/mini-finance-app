// src/components/SmoothScrollLink.js
import React from "react";

function SmoothScrollLink({ to, children }) {
  const handleClick = (e) => {
    e.preventDefault();
    const element = document.querySelector(to);
    const headerHeight =
      document.querySelector(".navbar")?.offsetHeight || 0;

    if (element) {
      window.scrollTo({
        top: element.offsetTop - headerHeight,
        behavior: "smooth",
      });
    }
  };

  return (
    <a href={to} className="smoothscroll" onClick={handleClick}>
      {children}
    </a>
  );
}

export default SmoothScrollLink;
