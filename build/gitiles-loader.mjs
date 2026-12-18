function decodeGitiles(content) {
	return Buffer.from(content.toString(), 'base64').toString('utf8');
}

export { decodeGitiles as default };
