const toggle = document.querySelector(".toggle"),
  nav = document.querySelector("nav");
function menu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}
toggle.onclick = () => menu(!nav.classList.contains("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    menu(false);
    toggle.focus();
  }
});
document.addEventListener("click", (e) => {
  if (!e.target.closest("header")) menu(false);
});
document.querySelector(".share")?.addEventListener("click", async () => {
  const url = document.querySelector("link[rel=canonical]").href;
  const status = document.querySelector("output");
  try {
    if (navigator.share) await navigator.share({ title: document.title, url });
    else {
      await navigator.clipboard.writeText(url);
      status.textContent = "Link copied";
    }
  } catch (error) {
    if (error.name !== "AbortError") status.textContent = url;
  }
});
