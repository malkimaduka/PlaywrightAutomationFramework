import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({
    path: path.resolve(__dirname, '../.env')
});

function getRequiredEnv(key: string): string {

    const value = process.env[key];

    if (!value || !value.trim()) {
        throw new Error(
            `Missing required environment variable: ${key}`
        );
    }

    return value;
}

export const ENV = {
    BASE_URL: getRequiredEnv('BASE_URL'),
    EMAIL: getRequiredEnv('EMAIL'),
    PASSWORD: getRequiredEnv('PASSWORD'),
    USER_FULL_NAME: getRequiredEnv('USER_FULL_NAME')
};