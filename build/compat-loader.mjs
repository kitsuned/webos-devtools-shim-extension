function adaptCompatibility(source) {
	let adapted = source;
	const replacements = [
		['window.DevToolsAPI = DevToolsAPI;', ''],
		['window.InspectorFrontendHost = new InspectorFrontendHostImpl();', ''],
		['const majorVersion = getRemoteMajorVersion();', 'const majorVersion = profile;'],
		[
			'document.head.appendChild(createStyleElement(styleText));',
			'appendStyle(createStyleElement(styleText));',
		],
	];
	for (const [before, after] of replacements) {
		if (adapted.split(before).length !== 2) {
			throw new Error(`Chromium compatibility source changed: ${before}`);
		}
		adapted = adapted.replace(before, after);
	}

	return `export default function installCompatibility({profile, Map, Set, setImmediate, appendStyle}) {
${adapted}
}`;
}

export { adaptCompatibility as default };
