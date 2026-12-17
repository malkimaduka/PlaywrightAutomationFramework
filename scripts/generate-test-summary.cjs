const fs = require('node:fs');
const path = require('node:path');

const resultsDir = 'allure-results';
const summaryFile = process.env.GITHUB_STEP_SUMMARY;

if (!summaryFile) {
    console.log('GitHub Actions summary is not available locally.');
    process.exit(0);
}

const results = fs.existsSync(resultsDir)
    ? fs
          .readdirSync(resultsDir)
          .filter((file) => file.endsWith('-result.json'))
          .map((file) => JSON.parse(fs.readFileSync(path.join(resultsDir, file), 'utf8')))
    : [];

// Keep the latest attempt of each test
const latestResults = new Map();

for (const result of results) {
    const key = result.historyId || result.uuid;
    const previous = latestResults.get(key);

    if (!previous || result.start >= previous.start) {
        latestResults.set(key, result);
    }
}

const tests = [...latestResults.values()];

function getStatistics(items) {
    return {
        total: items.length,
        passed: items.filter((test) => test.status === 'passed').length,
        failed: items.filter((test) => test.status === 'failed').length,
        broken: items.filter((test) => test.status === 'broken').length,
        skipped: items.filter((test) => test.status === 'skipped').length,
    };
}

const stats = getStatistics(tests);

const passRate = stats.total ? ((stats.passed / stats.total) * 100).toFixed(2) : 'N/A';

const browsers = ['setup', 'chromium', 'firefox', 'webkit'];

function getProject(test) {
    return (
        test.parameters?.find((parameter) => parameter.name.toLowerCase() === 'project')?.value ||
        ''
    );
}

function getStatus(items) {
    if (!items.total) return '⚪ Not executed';
    if (items.failed || items.broken) return '❌ Failed';
    if (items.passed === items.total) return '✅ Passed';
    return '⚠️ Incomplete';
}

function qualityStatus(outcome) {
    if (outcome === 'success') return '✅ Passed';
    if (outcome === 'failure') return '❌ Failed';
    if (outcome === 'cancelled') return '⚠️ Cancelled';
    return '⚪ Not executed';
}

const validTimes = tests.filter(
    (test) => Number.isFinite(test.start) && Number.isFinite(test.stop),
);

const duration = validTimes.length
    ? Math.max(...validTimes.map((test) => test.stop)) -
      Math.min(...validTimes.map((test) => test.start))
    : 0;

const minutes = Math.floor(duration / 60000);
const seconds = Math.floor((duration % 60000) / 1000);

const repository = process.env.GITHUB_REPOSITORY;
const branch = process.env.GITHUB_REF_NAME;
const suite = process.env.TEST_SUITE || 'regression';
const browser = process.env.BROWSER || 'all';

const summary = [
    '# 🚀 Playwright Automation Test Report',
    '',
    `**Test execution:** ${getStatus(stats)}`,
    '',
    '## 📊 Test Execution Overview',
    '',
    '| Metric | Result |',
    '|---|---:|',
    `| Total executions | ${stats.total} |`,
    `| Passed | ${stats.passed} |`,
    `| Failed | ${stats.failed} |`,
    `| Broken | ${stats.broken} |`,
    `| Skipped | ${stats.skipped} |`,
    `| Pass rate | ${passRate === 'N/A' ? passRate : `${passRate}%`} |`,
    '',
    '## 🌐 Cross-Browser Execution',
    '',
    '| Browser | Total | Passed | Failed | Broken | Skipped | Status |',
    '|---|---:|---:|---:|---:|---:|---|',
];

for (const browserName of browsers) {
    const browserTests = tests.filter((test) => {
        const project = getProject(test);

        return project === browserName || project === `${browserName}-authenticated`;
    });

    const result = getStatistics(browserTests);

    summary.push(
        `| ${browserName} | ${result.total} | ${result.passed} | ${result.failed} | ${result.broken} | ${result.skipped} | ${getStatus(result)} |`,
    );
}

summary.push(
    '',
    '## 🛡️ Code Quality Checks',
    '',
    '| Quality Gate | Status |',
    '|---|---|',
    `| ESLint | ${qualityStatus(process.env.LINT_STATUS)} |`,
    `| Prettier | ${qualityStatus(process.env.FORMAT_STATUS)} |`,
    `| TypeScript | ${qualityStatus(process.env.TYPECHECK_STATUS)} |`,
    '',
    '## ⚙️ Execution Details',
    '',
    '| Property | Value |',
    '|---|---|',
    `| Test suite | ${suite} |`,
    `| Browser selection | ${browser} |`,
    `| Branch | ${branch} |`,
    '| Environment | GitHub Actions |',
    `| Test execution window | ${minutes}m ${seconds}s |`,
    '',
    '## 📑 Reports & Resources',
    '',
    '- [View Latest Published Allure Report](https://malkimaduka.github.io/PlaywrightAutomationFramework/)',
    `- [View Source Code](https://github.com/${repository})`,
    `- [View Workflow Run](https://github.com/${repository}/actions/runs/${process.env.GITHUB_RUN_ID})`,
    '',
    '> Detailed test reports are available in the workflow artifacts.',
    '',
);

fs.appendFileSync(summaryFile, summary.join('\n'));

console.log('GitHub Actions test summary generated successfully.');
