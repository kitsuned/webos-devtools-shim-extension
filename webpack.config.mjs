import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import CopyPlugin from 'copy-webpack-plugin';
import HtmlPlugin from 'html-webpack-plugin';
import ZipPlugin from 'zip-webpack-plugin';

const { version } = JSON.parse(readFileSync('src/manifest.json', 'utf8'));

const chromium = {
	url: 'https://chromium.googlesource.com/devtools/devtools-frontend/+/9708a7d8f867a13aab9a5d47ae785fce5df0310d/front_end/devtools_compatibility.js?format=TEXT',
	licenseUrl:
		'https://chromium.googlesource.com/devtools/devtools-frontend/+/9708a7d8f867a13aab9a5d47ae785fce5df0310d/LICENSE?format=TEXT',
};

const escapeHTML = text =>
	text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export default (env = {}) => ({
	mode: 'production',
	entry: {
		shim: './src/shim.js',
		status: './src/status.js',
		popup: './src/popup.js',
	},
	output: {
		path: resolve('dist'),
		filename: '[name].js',
		publicPath: '',
		clean: true,
	},
	devtool: false,
	optimization: { minimize: false },
	experiments: {
		buildHttp: {
			allowedUris: [chromium.url, chromium.licenseUrl],
			cacheLocation: resolve('upstream-cache'),
			lockfileLocation: resolve('webpack.http.lock'),
			frozen: false,
		},
	},
	module: {
		rules: [
			{
				scheme: 'https',
				test: /devtools_compatibility\.js$/,
				use: [
					{ loader: resolve('build/compat-loader.mjs') },
					{ loader: resolve('build/gitiles-loader.mjs') },
				],
			},
			{
				scheme: 'https',
				test: /\/LICENSE$/,
				type: 'asset/source',
				use: [{ loader: resolve('build/gitiles-loader.mjs') }],
			},
		],
	},
	plugins: [
		...(env.zip
			? [
					new ZipPlugin({
						filename: `legacy-webos-devtools-shim-${version}.zip`,
						fileOptions: {
							mtime: new Date(1980, 0, 1),
							mode: 0o100644,
							compress: true,
						},
					}),
				]
			: []),
		new CopyPlugin({
			patterns: [
				{ from: 'src/manifest.json', to: 'manifest.json' },
				{ from: 'src/popup.html', to: 'popup.html' },
				{ from: 'src/*.css', to: '[name][ext]' },
				{ from: 'assets/icons', to: 'icons' },
			],
		}),
		new HtmlPlugin({
			filename: 'license.html',
			inject: false,
			minify: false,
			templateContent: ({ compilation }) => {
				const upstream = [...compilation.modules].find(
					module => module.resource === chromium.licenseUrl,
				);
				if (!upstream) {
					throw new Error('Chromium license module is missing.');
				}

				return readFileSync('src/license.html', 'utf8')
					.replace(
						'{{CHROMIUM_LICENSE}}',
						escapeHTML(
							upstream
								.originalSource()
								.source()
								.toString()
								.replace(/^\/\/ ?/gm, ''),
						),
					)
					.replace('{{PROJECT_LICENSE}}', escapeHTML(readFileSync('LICENSE', 'utf8')));
			},
		}),
	],
});
