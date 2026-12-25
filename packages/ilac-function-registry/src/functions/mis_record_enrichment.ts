import {
    caseCodeFor,
    findParent,
    sessionWhere,
} from './counselling_case.js';
import {
    dependentsForWorker,
    dependentOnlyFamilyCount,
    uniqueDependents,
} from './household_view.js';
import {
    qualificationNamesByCode,
    withPathwayLabels,
} from './mis_pathway_labels.js';
import { readFkId } from './mis_scope.js';
import { readId, readText, type Row } from './rows.js';

type MisTableBundle = {
    workers: Row[];
    dependents: Row[];
    referrals: Row[];
    placements: Row[];
    counselling: Row[];
    enrolments: Row[];
    qualifications: Row[];
};

type MisIndices = {
    workersById: Map<number, Row>;
    dependentsById: Map<number, Row>;
    qualificationNames: Map<string, string>;
    latestEnrolmentStatusByWorker: Map<number, string>;
    referralCountByWorker: Map<number, number>;
    schemesByWorker: Map<number, Set<string>>;
    counsellingCountByWorker: Map<number, number>;
    placementCountByWorker: Map<number, number>;
};

function rowsById(rows: Row[], idKey: string): Map<number, Row> {
    const byId = new Map<number, Row>();

    for (const row of rows) {
        const id = readFkId(row, idKey);

        if (id > 0) {
            byId.set(id, row);
        }
    }

    return byId;
}

function incrementCount(map: Map<number, number>, workerId: number): void {
    if (workerId < 1) {
        return;
    }

    map.set(workerId, (map.get(workerId) || 0) + 1);
}

function addScheme(
    map: Map<number, Set<string>>,
    workerId: number,
    scheme: string,
): void {
    if (workerId < 1 || !scheme) {
        return;
    }

    const schemes = map.get(workerId) || new Set<string>();
    schemes.add(scheme);
    map.set(workerId, schemes);
}

function buildMisIndices(tables: MisTableBundle): MisIndices {
    const referralCountByWorker = new Map<number, number>();
    const schemesByWorker = new Map<number, Set<string>>();
    const counsellingCountByWorker = new Map<number, number>();
    const placementCountByWorker = new Map<number, number>();
    const latestEnrolmentStatusByWorker = new Map<number, string>();
    const enrolmentsSorted = [...tables.enrolments];

    enrolmentsSorted.sort(function enrolmentSort(left, right) {
        return (
            readId(right, 'bocw_enrolment_id') -
            readId(left, 'bocw_enrolment_id')
        );
    });

    for (const enrolment of enrolmentsSorted) {
        const workerId = readFkId(enrolment, 'worker_id');

        if (workerId > 0 && !latestEnrolmentStatusByWorker.has(workerId)) {
            latestEnrolmentStatusByWorker.set(
                workerId,
                readText(enrolment, 'status'),
            );
        }
    }

    for (const referral of tables.referrals) {
        const workerId = readFkId(referral, 'worker_id');
        incrementCount(referralCountByWorker, workerId);
        addScheme(
            schemesByWorker,
            workerId,
            readText(referral, 'scheme_name'),
        );
    }

    for (const counselling of tables.counselling) {
        incrementCount(
            counsellingCountByWorker,
            readFkId(counselling, 'worker_id'),
        );
    }

    for (const placement of tables.placements) {
        incrementCount(
            placementCountByWorker,
            readFkId(placement, 'worker_id'),
        );
    }

    return {
        workersById: rowsById(tables.workers, 'worker_id'),
        dependentsById: rowsById(tables.dependents, 'dependent_id'),
        qualificationNames: qualificationNamesByCode(tables.qualifications),
        latestEnrolmentStatusByWorker,
        referralCountByWorker,
        schemesByWorker,
        counsellingCountByWorker,
        placementCountByWorker,
    };
}

function workerRow(indices: MisIndices, workerId: number): Row {
    return indices.workersById.get(workerId) || {};
}

function dependentSummaryRows(dependents: Row[]): Row[] {
    const rows: Row[] = [];

    for (const dependent of uniqueDependents(dependents)) {
        rows.push({
            dependent_id: readId(dependent, 'dependent_id'),
            full_name: readText(dependent, 'full_name'),
            relationship: readText(dependent, 'relationship'),
            age: readId(dependent, 'age') || Number(dependent.age) || 0,
            education: readText(dependent, 'education'),
            school: readText(dependent, 'school'),
            is_dependant: readText(dependent, 'is_dependant') || 'Yes',
        });
    }

    return rows;
}

function dependentForReferral(args: {
    workerId: number;
    dependentName: string;
    dependents: Row[];
}): Row | undefined {
    const wanted = args.dependentName.trim().toLowerCase();

    if (!wanted) {
        return undefined;
    }

    for (const dependent of dependentsForWorker(args.dependents, args.workerId)) {
        if (readText(dependent, 'full_name').toLowerCase() === wanted) {
            return dependent;
        }
    }

    return undefined;
}

function resolvedCaseCode(row: Row): string {
    const caseCode = readText(row, 'case_code');

    if (caseCode) {
        return caseCode;
    }

    const referralCode = readText(row, 'referral_code');

    if (referralCode.startsWith('CNS-')) {
        return referralCode;
    }

    const counsellingId = readId(row, 'counselling_id');

    if (counsellingId > 0) {
        return caseCodeFor(counsellingId);
    }

    return '';
}

function enrichCounsellingRow(args: {
    row: Row;
    dependents: Row[];
    indices: MisIndices;
}): Row {
    const workerId = readFkId(args.row, 'worker_id');
    const dependentId = readFkId(args.row, 'dependent_id');
    const worker = workerRow(args.indices, workerId);
    const dependent =
        dependentId > 0 ? args.indices.dependentsById.get(dependentId) || {} : {};
    const household = dependentsForWorker(args.dependents, workerId);
    const forWorker = dependentId < 1;
    const parent = findParent(household);
    const parentName =
        readText(args.row, 'parent_name') ||
        (parent ? readText(parent, 'full_name') : '');
    const parentPhone =
        readText(args.row, 'parent_phone') || readText(worker, 'phone');

    const enriched: Row = {
        ...args.row,
        worker_id: workerId,
        dependent_id: forWorker ? null : dependentId,
        worker_name: readText(worker, 'full_name'),
        worker_phone: readText(worker, 'phone'),
        candidate_name: forWorker
            ? readText(worker, 'full_name')
            : readText(dependent, 'full_name'),
        dependent_name: forWorker
            ? readText(worker, 'full_name')
            : readText(dependent, 'full_name'),
        dependent_age: forWorker
            ? readId(worker, 'age') || Number(worker.age) || 0
            : readId(dependent, 'age') || Number(dependent.age) || 0,
        dependent_education: forWorker
            ? readText(worker, 'education')
            : readText(dependent, 'education'),
        dependent_school: forWorker ? '' : readText(dependent, 'school'),
        dependent_relationship: forWorker
            ? 'You'
            : readText(dependent, 'relationship'),
        preference_label: sessionWhere({
            sessionMode: readText(args.row, 'session_mode'),
            ilacCentre: readText(args.row, 'ilac_centre'),
        }),
        parent_name: parentName,
        parent_phone: parentPhone,
        case_code: resolvedCaseCode(args.row),
    };

    return withPathwayLabels({
        row: enriched,
        qualificationNames: args.indices.qualificationNames,
    });
}

function enrichReferralRow(args: {
    row: Row;
    dependents: Row[];
    indices: MisIndices;
}): Row {
    const workerId = readFkId(args.row, 'worker_id');
    const worker = workerRow(args.indices, workerId);
    const workerName = readText(worker, 'full_name');
    const dependentName = readText(args.row, 'dependent_name');
    const matched = dependentForReferral({
        workerId,
        dependentName,
        dependents: args.dependents,
    });

    return {
        ...args.row,
        worker_name: workerName,
        worker_phone: readText(worker, 'phone'),
        worker_trade: readText(worker, 'trade'),
        beneficiary_name: dependentName || workerName,
        beneficiary_relation: matched
            ? readText(matched, 'relationship')
            : 'Worker',
    };
}

function enrichPlacementRow(args: {
    row: Row;
    indices: MisIndices;
}): Row {
    const worker = workerRow(args.indices, readFkId(args.row, 'worker_id'));

    return {
        ...args.row,
        worker_name: readText(worker, 'full_name'),
        worker_phone: readText(worker, 'phone'),
        worker_trade: readText(worker, 'trade'),
        provisional_id: readText(worker, 'provisional_id'),
    };
}

function enrichWorkerRow(args: {
    row: Row;
    dependents: Row[];
    indices: MisIndices;
}): Row {
    const workerId = readFkId(args.row, 'worker_id');
    const household = dependentsForWorker(args.dependents, workerId);
    const schemes = args.indices.schemesByWorker.get(workerId);

    return {
        ...args.row,
        family_member_count: dependentOnlyFamilyCount(household),
        dependents: dependentSummaryRows(household),
        schemes_linked_count: args.indices.referralCountByWorker.get(workerId) || 0,
        schemes_linked: schemes ? [...schemes] : [],
        counselling_count:
            args.indices.counsellingCountByWorker.get(workerId) || 0,
        placement_count: args.indices.placementCountByWorker.get(workerId) || 0,
        enrolment_status:
            args.indices.latestEnrolmentStatusByWorker.get(workerId) || '',
    };
}

function enrichEnrolmentRow(args: {
    row: Row;
    indices: MisIndices;
}): Row {
    const workerId = readFkId(args.row, 'worker_id');
    const worker = workerRow(args.indices, workerId);
    const workerName = readText(args.row, 'worker_name');

    return {
        ...args.row,
        worker_name: workerName || readText(worker, 'full_name'),
    };
}

function enrichMisRow(args: {
    subject: string;
    row: Row;
    dependents: Row[];
    indices: MisIndices;
}): Row {
    if (args.subject === 'counselling') {
        return enrichCounsellingRow({
            row: args.row,
            dependents: args.dependents,
            indices: args.indices,
        });
    }

    if (args.subject === 'referral') {
        return enrichReferralRow({
            row: args.row,
            dependents: args.dependents,
            indices: args.indices,
        });
    }

    if (args.subject === 'placement') {
        return enrichPlacementRow({ row: args.row, indices: args.indices });
    }

    if (args.subject === 'worker') {
        return enrichWorkerRow({
            row: args.row,
            dependents: args.dependents,
            indices: args.indices,
        });
    }

    if (args.subject === 'enrolment') {
        return enrichEnrolmentRow({ row: args.row, indices: args.indices });
    }

    return args.row;
}

export {
    buildMisIndices,
    enrichMisRow,
    type MisIndices,
    type MisTableBundle,
};