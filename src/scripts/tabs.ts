// Pestañas accesibles: [data-tabs] > [role=tab][data-tab-target] y [data-tab-panel]
document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((root) => {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-tab-target]"));
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-tab-panel]"));
  const activar = (id: string) => {
    tabs.forEach((t) => t.setAttribute("aria-selected", String(t.dataset.tabTarget === id)));
    panels.forEach((p) => p.classList.toggle("hidden", p.dataset.tabPanel !== id));
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => activar(t.dataset.tabTarget!));
    t.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      n.focus();
      activar(n.dataset.tabTarget!);
    });
  });
  if (tabs[0]) activar(tabs[0].dataset.tabTarget!);
});
