// Fade up offscreen sections once. Do not hide already-painted content or
// rescan the entire document as animated counters update their text.
export function startReveal() {
  if (!('IntersectionObserver' in window)) return;
  const selector = '.reveal:not([data-reveal]), .stagger > *:not([data-reveal])';
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    (entry.target as HTMLElement).dataset.reveal = 'in';
    io.unobserve(entry.target);
  }), { rootMargin: '0px 0px -5% 0px' });
  const scan = (root: ParentNode) => {
    const nodes = Array.from(root.querySelectorAll<HTMLElement>(selector));
    if (root instanceof HTMLElement && root.matches(selector)) nodes.unshift(root);
    const previousFold = window.innerHeight;
    // Read geometry before mutating DOM styles.
    const below = nodes.map(node => node.getBoundingClientRect().top >= previousFold);
    nodes.forEach((node, index) => {
      node.dataset.reveal = below[index] ? 'pre' : 'in';
      if (below[index]) io.observe(node);
    });
  };
  window.setTimeout(() => {
    scan(document);
    const pending = new Set<HTMLElement>();
    let frame = 0;
    new MutationObserver(records => {
      for (const record of records) for (const node of record.addedNodes) {
        if (node instanceof HTMLElement) pending.add(node);
      }
      if (!pending.size || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        for (const node of pending) if (node.isConnected) scan(node);
        pending.clear();
      });
    }).observe(document.body, { childList: true, subtree: true });
  }, 100);
}
