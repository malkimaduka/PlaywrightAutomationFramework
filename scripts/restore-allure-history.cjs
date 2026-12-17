const fs = require('node:fs');
const path = require('node:path');

const reportUrl = 'https://malkimaduka.github.io/PlaywrightAutomationFramework';

const historyDir = 'allure-public-results/history';

const historyFiles = [
    'history.json',
    'history-trend.json',
    'duration-trend.json',
    'retry-trend.json',
    'categories-trend.json',
];

async function restoreHistory() {
    fs.mkdirSync(historyDir, { recursive: true });

    for (const file of historyFiles) {
        const url = `${reportUrl}/history/${file}`;

        const response = await fetch(url, {
            cache: 'no-store',
            signal: AbortSignal.timeout(15000),
        });

        if (response.status === 404) {
            console.log(`No previous history found: ${file}`);
            continue;
        }

        if (!response.ok) {
            throw new Error(`Unable to restore ${file}: ${response.status}`);
        }

        const history = await response.json();

        fs.writeFileSync(path.join(historyDir, file), JSON.stringify(history, null, 2));

        console.log(`Restored: ${file}`);
    }
}

restoreHistory().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
