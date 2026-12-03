/* Shared Digital Craft Workshop Shell — 100% Local, Zero Network Calls */
(function () {
  const TOOLS = [
    { id: 'hub', label: 'All 5 Tools', href: '/' },
    { id: 'resume', label: 'Resume', href: '/resume/' },
    { id: 'pdf', label: 'PDF Sign & Redact', href: '/pdf/' },
    { id: 'invoice', label: 'Invoice', href: '/invoice/' },
    { id: 'qr', label: 'Static QR', href: '/qr/' },
    { id: 'subscriptions', label: 'Bank CSV Hunter', href: '/subscriptions/' },
  ];

  window.Benchwork = {
    init(activeId) {
      const mount = document.getElementById('bw-header-mount');
      if (mount) {
        const navLinks = TOOLS.map(
          (t) => `<a href="${t.href}" class="${t.id === activeId ? 'active' : ''}">${t.label}</a>`
        ).join('');
        mount.innerHTML = `
          <header class="bw-header">
            <div class="bw-header-inner">
              <a class="bw-brand" href="/">
                <span class="bw-brand-mark">BW</span>
                <span>Benchwork Tools</span>
              </a>
              <nav class="bw-nav" aria-label="Free tools navigation">${navLinks}</nav>
              <div class="bw-trust-bar">
                <button type="button" id="bw-offline-pill" class="bw-offline-pill" title="Click to inspect browser-enforced offline proof">
                  <span class="bw-dot"></span>
                  <span id="bw-offline-text">Local Only · 0 B Uploaded · Test in Airplane Mode ✈️</span>
                </button>
                <span class="bw-no-account">No Account Needed</span>
              </div>
            </div>
            <div id="bw-proof-box" class="bw-proof-box">
              <div class="bw-proof-inner">
                <div>
                  <strong>Browser-Enforced Privacy Proof:</strong>
                  This page sends <code>Content-Security-Policy: connect-src 'none'</code> — your browser mathematically blocks fetch, XHR, and WebSocket uploads. Turn off Wi-Fi or toggle Airplane Mode right now: every button keeps working.
                </div>
                <button type="button" id="bw-proof-close" style="background:#0E9F6E;color:#fff;border:none;border-radius:6px;padding:5px 10px;font-weight:700;cursor:pointer;">Got it</button>
              </div>
            </div>
          </header>
        `;
      }

      const footer = document.getElementById('bw-footer-mount');
      if (footer) {
        footer.innerHTML = `
          <footer class="bw-footer">
            <div class="bw-footer-inner">
              <div>
                <strong>Benchwork Tools — Free Your World from Monthly Traps.</strong><br/>
                The Unsubscribe Kit: 5 everyday tools built to run 100% locally in your browser (<code>$0</code> forever, zero logins, zero uploads, <code>connect-src 'none'</code>).
              </div>
              <div style="text-align:right;">
                <a href="https://benchworktools.github.io/" target="_blank" rel="noopener">Benchwork Hub</a> ·
                <a href="https://github.com/benchworktools" target="_blank" rel="noopener">GitHub</a> ·
                <a href="https://x.com/benchworktools" target="_blank" rel="noopener">X (@benchworktools)</a> ·
                <a href="mailto:benchworktools@gmail.com?subject=Tool%20%236%20Request%20(Unsubscribe%20Kit)">Request Tool #6</a><br/>
                <span style="font-size:11.5px;">Estimated typical monthly ranges for common consumer subscription tools; individual savings vary.</span>
              </div>
            </div>
          </footer>
        `;
      }

      const pill = document.getElementById('bw-offline-pill');
      const pillText = document.getElementById('bw-offline-text');
      const proofBox = document.getElementById('bw-proof-box');
      const proofClose = document.getElementById('bw-proof-close');

      function updateOnlineStatus() {
        if (!pill || !pillText) return;
        if (!navigator.onLine) {
          pill.classList.add('airplane');
          pillText.textContent = '✈️ AIRPLANE MODE VERIFIED — Running 100% On Your Device';
        } else {
          pill.classList.remove('airplane');
          pillText.textContent = 'Local Only · 0 B Uploaded · Test in Airplane Mode ✈️';
        }
      }
      window.addEventListener('online', updateOnlineStatus);
      window.addEventListener('offline', updateOnlineStatus);
      updateOnlineStatus();

      if (pill && proofBox) {
        pill.addEventListener('click', () => proofBox.classList.toggle('open'));
      }
      if (proofClose && proofBox) {
        proofClose.addEventListener('click', () => proofBox.classList.remove('open'));
      }

      // Mount post-win toast container
      if (!document.getElementById('bw-toast')) {
        const toast = document.createElement('div');
        toast.id = 'bw-toast';
        toast.className = 'bw-toast';
        toast.innerHTML = `
          <span id="bw-toast-msg">Exported cleanly — 0 bytes uploaded.</span>
          <button type="button" id="bw-toast-copy">Copy Link to Share</button>
          <a href="mailto:benchworktools@gmail.com?subject=Vote%20for%20Tool%20%236" style="color:#A7F3D0;font-weight:700;font-size:12.5px;">Vote on Tool #6</a>
          <button type="button" class="bw-toast-close" id="bw-toast-close" aria-label="Close">×</button>
        `;
        document.body.appendChild(toast);
        document.getElementById('bw-toast-close').addEventListener('click', () => toast.classList.remove('show'));
        document.getElementById('bw-toast-copy').addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(window.location.href);
            document.getElementById('bw-toast-copy').textContent = 'Link Copied ✓';
            setTimeout(() => (document.getElementById('bw-toast-copy').textContent = 'Copy Link to Share'), 2200);
          } catch (_) {
            document.getElementById('bw-toast-copy').textContent = window.location.origin;
          }
        });
      }
    },

    showToast(msg) {
      const toast = document.getElementById('bw-toast');
      const el = document.getElementById('bw-toast-msg');
      if (!toast || !el) return;
      el.textContent = msg;
      toast.classList.add('show');
    },

    downloadBlob(blob, filename) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    },

    escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    },
  };
})();
