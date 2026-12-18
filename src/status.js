chrome.runtime.onMessage.addListener((message, sender, reply) => {
	if (message.type === 'shim-status') {
		reply({
			injected:
				document.documentElement?.getAttribute('data-webos-devtools-shim') === 'injected',
		});
	}
});
