document.addEventListener('DOMContentLoaded', () => {
  async function copyText(value) {
    if (navigator.clipboard?.writeText) {
      try {
        await Promise.race([
          navigator.clipboard.writeText(value),
          new Promise((_, reject) => window.setTimeout(() => reject(new Error('clipboard timeout')), 500))
        ]);
        return true;
      } catch {
        // Fall through for browsers that block Clipboard API access.
      }
    }

    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    textarea.remove();
    return copied;
  }

  const segments = document.querySelectorAll('[data-model]');
  const panels = document.querySelectorAll('[data-panel]');

  segments.forEach((segment) => {
    segment.addEventListener('click', () => {
      const selected = segment.dataset.model;
      segments.forEach((item) => {
        const active = item === segment;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
      });
      panels.forEach((panel) => {
        const active = panel.dataset.panel === selected;
        panel.classList.toggle('active', active);
        panel.hidden = !active;
      });
    });
  });

  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy;
      const copied = await copyText(value);
      button.textContent = copied ? '已复制' : '复制失败';
      window.setTimeout(() => {
        button.textContent = '复制';
      }, 1800);
    });
  });

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
});
