"use strict";

/* ==================================================
   ABOUT SECTION HIGHLIGHT
================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const aboutLink = document.querySelector('a.navLink[href="#"]');
    const aboutSection = document.querySelector(".sectionOne");

    if (aboutLink && aboutSection) {
        aboutLink.addEventListener("click", (e) => {
            e.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            aboutSection.classList.remove("highlight");
            void aboutSection.offsetWidth; // force reflow
            aboutSection.classList.add("highlight");

            setTimeout(() => {
                aboutSection.classList.remove("highlight");
            }, 1000);
        });
    }
});

/* ==================================================
   SCROLL REVEAL ANIMATIONS
================================================== */

const revealElements = document.querySelectorAll(
    ".skill, .project-row, .certificate"
);

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((el) => revealObserver.observe(el));

/* ==================================================
   BASIC IMAGE PROTECTION (DISCOURAGEMENT)
================================================== */

// Disable right-click on images
document.addEventListener("contextmenu", (e) => {
    if (e.target.tagName === "IMG") {
        e.preventDefault();
    }
});

// Disable drag on images
document.querySelectorAll("img").forEach((img) => {
    img.setAttribute("draggable", "false");
});

// Disable common save shortcuts (Ctrl+S, Cmd+S)
document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
    }
});
