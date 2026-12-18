import installCompatibility from 'https://chromium.googlesource.com/devtools/devtools-frontend/+/9708a7d8f867a13aab9a5d47ae785fce5df0310d/front_end/devtools_compatibility.js?format=TEXT';
import 'https://chromium.googlesource.com/devtools/devtools-frontend/+/9708a7d8f867a13aab9a5d47ae785fce5df0310d/LICENSE?format=TEXT';

const paths = [
	'/webkit/inspector/inspector.html',
	'/devtools/devtools.html',
	'/devtools/inspector.html',
	'/devtools/toolbox.html',
];

if (
	window === window.top &&
	location.protocol === 'http:' &&
	['9998', '9999'].includes(location.port) &&
	paths.includes(location.pathname) &&
	!Object.prototype.hasOwnProperty.call(window, '__webOSDevToolsCompat')
) {
	installCompatibility({
		profile: 45,
		Map: window.Map,
		Set: window.Set,
		setImmediate: callback => window.setTimeout(callback, 0),
		appendStyle(style) {
			if (document.head) {
				document.head.appendChild(style);

				return;
			}

			const observer = new MutationObserver(() => {
				if (!document.head) {
					return;
				}

				observer.disconnect();
				document.head.appendChild(style);
			});

			observer.observe(document, { childList: true, subtree: true });
		},
	});

	Object.defineProperty(window, '__webOSDevToolsCompat', { value: true });

	const markInjected = () => {
		if (!document.documentElement) {
			return;
		}

		document.documentElement.setAttribute('data-webos-devtools-shim', 'injected');

		observer.disconnect();
	};

	const observer = new MutationObserver(markInjected);

	observer.observe(document, { childList: true, subtree: true });

	markInjected();
}
