import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const envFile = resolve(import.meta.dirname, '../../.env');
let envFileLoaded = false;

function readVariable(name: string): string {
  if (!envFileLoaded) {
    if (existsSync(envFile)) process.loadEnvFile(envFile);
    envFileLoaded = true;
  }
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}: copy .env.example to .env`);
  return value;
}

export function getBaseUrl(target: 'ui' | 'api'): string {
  return readVariable(target === 'ui' ? 'UI_BASE_URL' : 'API_BASE_URL');
}

export const sauceUsers = ['standard', 'problem'] as const;
export type SauceUser = (typeof sauceUsers)[number];

export type Credentials = { username: string; password: string };

const usernameVariables: Record<SauceUser, string> = {
  standard: 'SAUCE_STANDARD_USER',
  problem: 'SAUCE_PROBLEM_USER',
};

export function getCredentials(user: SauceUser): Credentials {
  return {
    username: readVariable(usernameVariables[user]),
    password: readVariable('SAUCE_PASSWORD'),
  };
}
