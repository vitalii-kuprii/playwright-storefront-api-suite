import { test } from '@playwright/test';
import { stripVTControlCharacters } from 'node:util';
import { knownBugs, type KnownBug, type KnownBugId, type StepName } from './registry.ts';

export type Step = <T>(name: StepName, body: () => Promise<T>) => Promise<T>;

async function runPinnedStep<T>(
  bugId: KnownBugId,
  bug: KnownBug,
  body: () => Promise<T>,
): Promise<T> {
  const label = `${bugId}: ${bug.title}`;
  const outcome = await body().then(
    (value) => ({ passed: true as const, value }),
    (error: unknown) => ({ passed: false as const, error }),
  );
  if (outcome.passed) {
    if (bug.status === 'open') {
      throw new Error(`${label} no longer reproduces: set its status to 'fixed'`);
    }
    return outcome.value;
  }
  const message = outcome.error instanceof Error ? outcome.error.message : String(outcome.error);
  if (bug.status === 'open' && bug.symptom.test(stripVTControlCharacters(message))) {
    test.fail(true, label);
  }
  throw outcome.error;
}

export function createKnownBugStep(bugId: KnownBugId | undefined): {
  step: Step;
  ensurePinnedStepRan: () => void;
} {
  const bug: KnownBug | undefined = bugId === undefined ? undefined : knownBugs[bugId];
  let pinnedStepRan = false;

  const runStep = <T>(name: StepName, body: () => Promise<T>): Promise<T> => {
    if (bugId === undefined || bug === undefined || bug.step !== name) return body();
    pinnedStepRan = true;
    return runPinnedStep(bugId, bug, body);
  };

  const step: Step = (name, body) => test.step(name, () => runStep(name, body));

  const ensurePinnedStepRan = (): void => {
    if (bug?.status === 'open' && !pinnedStepRan) {
      throw new Error(`${bugId} is declared but its step "${bug.step}" never ran`);
    }
  };

  return { step, ensurePinnedStepRan };
}
