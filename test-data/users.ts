import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadEnvFile } from 'node:process';

const envPath = resolve(__dirname, '../.env');

if (existsSync(envPath)) {
    loadEnvFile(envPath);
}

function getRequiredEnv(name: string): string {
    const value = process.env[name];

    if (!value) {
        throw new Error(`Missing environment variable: ${name}`);
    }

    return value;
}

export const users = {
    validUser: {
        get email() {
            return getRequiredEnv('TEST_USER_EMAIL');
        },

        get password() {
            return getRequiredEnv('TEST_USER_PASSWORD');
        },
    },

    invalidUser: {
        email: 'nobody123@example.com',
        password: 'wrongpass123',
    },
};