import config from '@kitsuned/eslint-config/app';

export default [
	...config,
	{ ignores: ['upstream-cache/**'] },
	{
		files: ['src/**/*.js'],
		languageOptions: { globals: { chrome: 'readonly' } },
	},
	{
		files: ['src/shim.js'],
		rules: {
			'import-x/no-unresolved': [
				'error',
				{ ignore: ['^https://chromium\\.googlesource\\.com/devtools/devtools-frontend/'] },
			],
		},
	},
];
