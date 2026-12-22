export type StepName =
  | 'Read product prices'
  | 'Add products to cart'
  | 'Fill customer information'
  | 'Verify order totals';

export type KnownBug<Id extends string = string> = {
  id: Id;
  title: string;
  status: 'open' | 'fixed';
  step: StepName;
  symptom: RegExp;
};

function defineKnownBugs<const T extends { [Id in keyof T & string]: KnownBug<Id> }>(bugs: T): T {
  return bugs;
}

export const knownBugs = defineKnownBugs({
  'SD-1': {
    id: 'SD-1',
    title: 'Problem user: typing into Last Name overwrites First Name and leaves Last Name empty',
    status: 'open',
    step: 'Fill customer information',
    symptom:
      /First Name field should hold "[^"]+", not the last name "([^"]+)"[\s\S]*Received: "\1"/,
  },
});

export type KnownBugId = keyof typeof knownBugs;
