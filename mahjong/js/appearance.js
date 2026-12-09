(() => {
  const root = document.documentElement;
  const key = 'parlor-appearance';
  const deviceTheme = matchMedia('(prefers-color-scheme: dark)');
  const control = '[data-appearance-control]';

  function readPreference() {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function applyPreference(value) {
    const preference = value === 'light' || value === 'dark' ? value : 'system';
    const theme = preference === 'system' ? (deviceTheme.matches ? 'dark' : 'light') : preference;
    root.dataset.appearance = preference;
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#11191e' : '#393d3f';
    for (const select of document.querySelectorAll(control)) select.value = preference;
  }

  applyPreference(readPreference());
  document.addEventListener('DOMContentLoaded', () => applyPreference(root.dataset.appearance), { once: true });
  document.addEventListener('change', event => {
    if (!event.target.matches(control)) return;
    applyPreference(event.target.value);
    try {
      localStorage.setItem(key, root.dataset.appearance);
    } catch {
      // The setting still applies to this page when storage is unavailable.
    }
  });
  deviceTheme.addEventListener('change', () => applyPreference(root.dataset.appearance));
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) applyPreference(readPreference());
  });
})();
