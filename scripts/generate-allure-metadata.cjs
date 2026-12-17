const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

const resultsDir = 'allure-public-results';
const isCI = process.env.GITHUB_ACTIONS === 'true';

fs.mkdirSync(resultsDir, { recursive: true });

// Environment information
const environment = {
    Framework: 'Playwright',
    Language: 'TypeScript',
    'Node.js Version': process.version,
    'Operating System': os.platform(),
    Architecture: os.arch(),
    'Execution Environment': isCI ? 'GitHub Actions' : 'Local',
    'Test Suite': process.env.TEST_SUITE || 'Not specified',
    'Browser Selection': process.env.BROWSER || 'Not specified',
    Branch: process.env.GITHUB_REF_NAME || 'Local',
};

const environmentContent = Object.entries(environment)
    .map(([key, value]) => `${key.replace(/ /g, '\\ ')}=${value}`)
    .join('\n');

fs.writeFileSync(path.join(resultsDir, 'environment.properties'), environmentContent);

// Executor information
const executor = {
    name: isCI ? 'GitHub Actions' : 'Local Execution',
    type: isCI ? 'github' : 'local',
    reportName: 'Playwright Automation Report',
};

if (isCI) {
    const repository = process.env.GITHUB_REPOSITORY;
    const runId = process.env.GITHUB_RUN_ID;
    const runNumber = Number(process.env.GITHUB_RUN_NUMBER);

    Object.assign(executor, {
        url: `https://github.com/${repository}/actions`,
        buildOrder: runNumber,
        buildName: `Build #${runNumber}`,
        buildUrl: `https://github.com/${repository}/actions/runs/${runId}`,
        reportUrl: 'https://malkimaduka.github.io/PlaywrightAutomationFramework/',
    });
}

fs.writeFileSync(path.join(resultsDir, 'executor.json'), JSON.stringify(executor, null, 2));

console.log('Allure environment information generated.');
console.log('Allure executor information generated.');
