module.exports = {
	preset: 'jest-preset-angular',
	setupFilesAfterEnv: ['<rootDir>/src/sm_client/setup-jest.ts'],
	globalSetup: 'jest-preset-angular/global-setup',
	globals: {
		'ts-jest': {
			tsconfig: '<rootDir>/tsconfig.spec.json',
			stringifyContentPathRegex: '\\.(html|svg)$',
		},
	},
	transformIgnorePatterns: [
		'node_modules/(?!.*\\.mjs$)', // This line is crucial for handling ES modules in node_modules
	],
	transform: {
		'^.+\\.(ts|js|mjs|html)$': 'ts-jest',
	},
	moduleNameMapper: {
		'^@app/(.*)$': '<rootDir>/src/sm_client/app/$1',
		'^@environments/(.*)$': '<rootDir>/src/environments/$1',
		'^@assets/(.*)$': '<rootDir>/src/sm_client/assets/$1',
		'^src/(.*)$': '<rootDir>/src/$1',
		"hlog": "<rootDir>/src/sm_client/scripts/hiram-logger.js",
	},
	testMatch: ['<rootDir>/src/sm_client/**/*.spec.ts'],
};
