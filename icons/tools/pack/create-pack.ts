// Based on https://iconify.design/docs/libraries/tools/examples/import-mdi.html

import { promises as fs } from 'fs';
import { dirname } from 'path';

// Installation: npm install --save-dev @iconify/tools
import {
	importDirectory,
	cleanupSVG,
	parseColors,
	isEmptyColor,
	runSVGO,
} from '@iconify/tools';
import type { IconifyInfo } from '@iconify/types';

// File to save icon set to
const target = '/json/kubernetes.json';

// SVG files location
const sourceSVGDir = '/svg';

// Prefix to use for icon set
const prefix = 'kubernetes';

// Icon set information
const info: IconifyInfo = {
	name: 'Kubernetes Community Icons',
	author: {
		name: 'Kubernetes Community',
		url: 'https://github.com/kubernetes/community/tree/master/icons',
	},
	license: {
		title: 'Apache License',
		url: 'https://github.com/kubernetes/community/blob/master/LICENSE',
		spdx: 'Apache-2.0',
	},
	height: 24,
	samples: ['deploy', 'service', 'ing'],
};

// Import icons
(async function () {
	// Import icons
	const iconSet = await importDirectory(sourceSVGDir, {
		prefix,
    ignoreImportErrors: true,
	});

	// Set info
	iconSet.info = info;

	// Validate, clean up, fix palette and optimise
	await iconSet.forEach((name, type) => {
		if (type !== 'icon') {
			return;
		}

		// Get SVG instance for parsing
		const svg = iconSet.toSVG(name);
		if (!svg) {
			// Invalid icon
			iconSet.remove(name);
			return;
		}

		// Clean up and optimise icons
		try {
			// Clean up icon code
			cleanupSVG(svg);

			// Optimise
			runSVGO(svg);
		} catch (err) {
			// Invalid icon
			console.error(`Error parsing ${name}:`, err);
			iconSet.remove(name);
			return;
		}

		// Update icon from SVG instance
		iconSet.fromSVG(name, svg);
	});
	console.log(`Imported ${iconSet.count()} icons`);

	// Export to IconifyJSON, convert to string
	const output = JSON.stringify(iconSet.export(), null, '\t');

	// Create directory for output if missing
	const dir = dirname(target);
	try {
		await fs.mkdir(dir, {
			recursive: true,
		});
	} catch (err) {
		//
	}

	// Save to file
	await fs.writeFile(target, output, 'utf8');

	console.log(`Saved ${target} (${output.length} bytes)`);
})().catch((err) => {
	console.error(err);
});
