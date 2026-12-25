import { readText, type Row } from './rows.js';

const PATH_SEPARATOR = '→';

function qualificationNamesByCode(rows: Row[]): Map<string, string> {
    const names = new Map<string, string>();

    for (const row of rows) {
        const code = readText(row, 'qualification_code');

        if (code) {
            names.set(code, readText(row, 'name') || code);
        }
    }

    return names;
}

function pathCodes(path: string): string[] | undefined {
    const trimmed = path.trim();

    if (!trimmed.includes(PATH_SEPARATOR)) {
        return undefined;
    }

    const codes: string[] = [];

    for (const part of trimmed.split(PATH_SEPARATOR)) {
        const code = part.trim();

        if (code) {
            codes.push(code);
        }
    }

    if (codes.length === 0) {
        return undefined;
    }

    return codes;
}

function stepLabel(code: string, names: Map<string, string>): string {
    const learningName = names.get(code) || code;

    return `${code}. ${learningName}`;
}

function pathLabel(path: string, names: Map<string, string>): string {
    const codes = pathCodes(path);

    if (!codes) {
        return path.trim();
    }

    const labels: string[] = [];

    for (const code of codes) {
        labels.push(stepLabel(code, names));
    }

    return labels.join(` ${PATH_SEPARATOR} `);
}

function pathwaySteps(path: string, names: Map<string, string>): Row[] {
    const codes = pathCodes(path);

    if (!codes) {
        return [];
    }

    const steps: Row[] = [];

    for (const code of codes) {
        const name = names.get(code) || code;

        steps.push({
            code,
            name,
            label: stepLabel(code, names),
        });
    }

    return steps;
}

function qualificationLearningName(code: string, names: Map<string, string>): string {
    if (!code) {
        return '';
    }

    return names.get(code) || '';
}

function withPathwayLabels(args: {
    row: Row;
    qualificationNames: Map<string, string>;
}): Row {
    const chosenPath = readText(args.row, 'chosen_path');
    const recommendedPath = readText(args.row, 'recommended_path');
    const fromCode = readText(args.row, 'from_code');
    const toCode = readText(args.row, 'to_code');

    return {
        ...args.row,
        chosen_path_label: pathLabel(chosenPath, args.qualificationNames),
        recommended_path_label: pathLabel(recommendedPath, args.qualificationNames),
        from_name:
            readText(args.row, 'from_name') ||
            qualificationLearningName(fromCode, args.qualificationNames),
        to_name:
            readText(args.row, 'to_name') ||
            qualificationLearningName(toCode, args.qualificationNames),
        pathway_steps: pathwaySteps(chosenPath, args.qualificationNames),
    };
}

export {
    pathLabel,
    pathwaySteps,
    qualificationLearningName,
    qualificationNamesByCode,
    withPathwayLabels,
};