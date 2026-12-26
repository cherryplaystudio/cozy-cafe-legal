// Cozy Café legal website. Everything can be read without this file; it only adds small comforts.
// It sends nothing anywhere and stores nothing.
(() => {
  document.documentElement.classList.add("js");

  // The menu on small screens
  const button = document.querySelector(".menu-btn");
  const nav = document.querySelector(".site-nav");
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
  };
  button.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      button.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".site-head")) setMenu(false);
  });

  // "On this page": always open on a computer, closed at first on a phone
  const toc = document.querySelector(".toc details");
  if (toc) {
    const small = matchMedia("(max-width: 760px)");
    const fit = () => { toc.open = !small.matches; };
    fit();
    small.addEventListener("change", fit);
    toc.querySelector("summary").addEventListener("click", (e) => { if (!small.matches) e.preventDefault(); });
  }

  // A link straight to a section lands there at once; later jumps on the page glide
  addEventListener("load", () => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
    requestAnimationFrame(() => document.documentElement.classList.add("ready"));
  });

  // "Copy this message" on the deletion page
  document.querySelectorAll("[data-copy]").forEach((b) => {
    const said = b.parentElement.querySelector(".copied");
    b.hidden = false;
    b.addEventListener("click", async () => {
      const letter = document.getElementById(b.dataset.copy);
      try {
        await navigator.clipboard.writeText(letter.textContent);
        said.textContent = "Copied";
      } catch {
        getSelection().selectAllChildren(letter);
        said.textContent = "Selected: now copy it with your device";
      }
    });
  });
})();
