(() => {
  // Copy buttons start hidden, so they only show where this script runs.
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    const target = document.getElementById(btn.dataset.copy);
    if (!target || !navigator.clipboard) return;
    btn.hidden = false;
    btn.addEventListener("click", async () => {
      let label = "Copied";
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
      } catch {
        label = "Copy failed";
      }
      btn.textContent = label;
      setTimeout(() => {
        btn.textContent = "Copy";
      }, 1600);
    });
  });
})();
