import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const termsPath = join(root, 'src', 'data', 'terms.json');
const additionalTermsPath = join(root, 'src', 'data', 'additionalTerms.json');
const additionalTerms2Path = join(root, 'src', 'data', 'additionalTerms2.json');
const terms = [
  ...JSON.parse(await readFile(termsPath, 'utf8')),
  ...JSON.parse(await readFile(additionalTermsPath, 'utf8')),
  ...JSON.parse(await readFile(additionalTerms2Path, 'utf8')),
];

const categories = new Set([
  '태양계와 천체',
  '별과 항성진화',
  '은하와 성간물질',
  '우주론',
  '관측천문학',
  '천체물리 기본 개념',
]);

const difficulties = new Set(['중급', '고급', '심화']);
const visualRulesPath = join(root, 'src', 'data', 'visuals.ts');
const requiredFields = [
  'id',
  'koName',
  'enName',
  'aliases',
  'category',
  'shortDefinition',
  'deepExplanation',
  'relatedTermIds',
  'tags',
  'difficulty',
];

const errors = [];

if (!Array.isArray(terms)) {
  errors.push('terms.json must contain an array.');
} else {
  if (terms.length !== 500) {
    errors.push(`Expected 500 terms, found ${terms.length}.`);
  }

  const ids = new Set();

  for (const term of terms) {
    for (const field of requiredFields) {
      if (!(field in term)) {
        errors.push(`${term.id ?? 'unknown'} is missing ${field}.`);
      }
    }

    if (typeof term.id !== 'string' || term.id.length === 0) {
      errors.push('Every term needs a non-empty string id.');
      continue;
    }

    if (ids.has(term.id)) {
      errors.push(`Duplicate id: ${term.id}.`);
    }
    ids.add(term.id);

    if (!categories.has(term.category)) {
      errors.push(`${term.id} has an unknown category: ${term.category}.`);
    }

    if (!difficulties.has(term.difficulty)) {
      errors.push(`${term.id} has an unknown difficulty: ${term.difficulty}.`);
    }

    for (const arrayField of ['aliases', 'relatedTermIds', 'tags']) {
      if (!Array.isArray(term[arrayField])) {
        errors.push(`${term.id}.${arrayField} must be an array.`);
      }
    }

    for (const textField of ['koName', 'enName', 'shortDefinition', 'deepExplanation']) {
      if (typeof term[textField] !== 'string' || term[textField].trim().length === 0) {
        errors.push(`${term.id}.${textField} must be a non-empty string.`);
      }
    }
  }

  for (const term of terms) {
    for (const relatedId of term.relatedTermIds ?? []) {
      if (!ids.has(relatedId)) {
        errors.push(`${term.id} references missing related term: ${relatedId}.`);
      }
    }
  }
}

const visualRules = await readFile(visualRulesPath, 'utf8');
for (const category of categories) {
  if (!visualRules.includes(category)) {
    errors.push(`Missing visual rule for category: ${category}.`);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(`Validated ${terms.length} astronomy terms.`);
