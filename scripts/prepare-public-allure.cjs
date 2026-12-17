const fs = require('node:fs');
const path = require('node:path');

const sourceDir = 'allure-results';
const targetDir = 'allure-public-results';

fs.rmSync(targetDir, { recursive: true, force: true });
fs.mkdirSync(targetDir, { recursive: true });

function sanitizeSteps(steps = []) {
    return steps.map((step) => ({
        name: 'Test execution step',
        status: step.status,
        stage: step.stage,
        start: step.start,
        stop: step.stop,
        steps: sanitizeSteps(step.steps),
    }));
}

function sanitizeResult(result) {
    return {
        uuid: result.uuid,
        historyId: result.historyId,
        testCaseId: result.testCaseId,
        name: result.name,
        fullName: result.fullName,
        status: result.status,
        stage: result.stage,
        start: result.start,
        stop: result.stop,
        labels: (result.labels || []).filter((label) =>
            ['suite', 'parentSuite', 'subSuite', 'tag', 'severity'].includes(label.name),
        ),
        parameters: (result.parameters || []).filter(
            (parameter) =>
                parameter.name === 'Project' &&
                /^(setup|chromium|firefox|webkit)(-authenticated)?$/.test(parameter.value),
        ),
        steps: sanitizeSteps(result.steps),
    };
}

const files = fs.readdirSync(sourceDir);

for (const file of files) {
    if (!file.endsWith('-result.json')) {
        continue;
    }

    const result = JSON.parse(fs.readFileSync(path.join(sourceDir, file), 'utf8'));

    fs.writeFileSync(path.join(targetDir, file), JSON.stringify(sanitizeResult(result), null, 2));
}

console.log('Public Allure results prepared successfully.');
