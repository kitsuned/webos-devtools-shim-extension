const status = document.getElementById('status');
const instructions = document.getElementById('instructions');

function showStatus(injected) {
	status.hidden = !injected;
	instructions.hidden = injected;
}

chrome.tabs.query({ active: true, currentWindow: true }).then(async ([tab]) => {
	if (!tab?.id) {
		return;
	}
	try {
		const result = await chrome.tabs.sendMessage(tab.id, {
			type: 'shim-status',
		});
		showStatus(Boolean(result?.injected));
	} catch {
		showStatus(false);
	}
});
