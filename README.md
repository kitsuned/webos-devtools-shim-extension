# Legacy webOS DevTools Shim

Fixes the legacy LG webOS TV Web Inspector (aka DevTools) in modern Chrome.

<a href="https://chromewebstore.google.com/detail/lfgjddnpghpadladahgijiiagocelldb"><img src="https://developer.chrome.com/static/docs/webstore/branding/image/HRs9MPufa1J1h5glNhut.png" alt="Available in the Chrome Web Store" height="62"></a>

Older webOS TVs serve a bundled DevTools frontend that relies on removed browser APIs (Custom Elements v0, Shadow DOM v0, and legacy DOM helpers), resulting in a blank or broken inspector page in modern Chrome. This extension automatically loads a bundled Chromium DevTools compatibility layer to restore those APIs on the fly.

Runs automatically on ports :9998 and :9999 with direct TV connections.

[Privacy](PRIVACY.md) · [License](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)
