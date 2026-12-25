import { Module } from '@nestjs/common';
import { FileIngestToolsModule } from '@available-tools/file-ingest-tools/file-ingest-tools.module';
import { WorkerQueueInfrastructureModule } from '../../workers/worker-queue-infrastructure.module';

/**
 * File-ingest BullMQ processors (codegen):
 * - ImportPrivacyChoicesWorker → available-tools/file-ingest-tools/file-ingest-worker/import-privacy-choices-177.worker.ts
 * - ImportWorkerUpdatesWorker → available-tools/file-ingest-tools/file-ingest-worker/import-worker-updates-176.worker.ts
 * - ImportWorkerMessagesWorker → available-tools/file-ingest-tools/file-ingest-worker/import-worker-messages-175.worker.ts
 * - ImportWorkerDocumentsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-worker-documents-174.worker.ts
 * - ImportAuditLogWorker → available-tools/file-ingest-tools/file-ingest-worker/import-audit-log-148.worker.ts
 * - ImportBocwEnrolmentsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-bocw-enrolments-147.worker.ts
 * - ImportMisCounsellingWorker → available-tools/file-ingest-tools/file-ingest-worker/import-mis-counselling-146.worker.ts
 * - ImportMisPlacementsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-mis-placements-145.worker.ts
 * - ImportMisReferralsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-mis-referrals-144.worker.ts
 * - ImportMisDependentsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-mis-dependents-143.worker.ts
 * - ImportMisWorkersWorker → available-tools/file-ingest-tools/file-ingest-worker/import-mis-workers-142.worker.ts
 * - ImportStaffAssignmentsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-staff-assignments-141.worker.ts
 * - ImportJourneyStepsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-journey-steps-140.worker.ts
 * - ImportJourneysWorker → available-tools/file-ingest-tools/file-ingest-worker/import-journeys-139.worker.ts
 * - ImportAssessmentBatchesWorker → available-tools/file-ingest-tools/file-ingest-worker/import-assessment-batches-138.worker.ts
 * - ImportSkillLinksWorker → available-tools/file-ingest-tools/file-ingest-worker/import-skill-links-137.worker.ts
 * - ImportQualificationsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-qualifications-136.worker.ts
 * - ImportJobMelasWorker → available-tools/file-ingest-tools/file-ingest-worker/import-job-melas-135.worker.ts
 * - ImportEmployerDemandsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-employer-demands-134.worker.ts
 * - ImportWorksitesWorker → available-tools/file-ingest-tools/file-ingest-worker/import-worksites-133.worker.ts
 * - ImportBocwRegisterWorker → available-tools/file-ingest-tools/file-ingest-worker/import-bocw-register-132.worker.ts
 * - ImportDependentsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-dependents-131.worker.ts
 * - ImportWorkersWorker → available-tools/file-ingest-tools/file-ingest-worker/import-workers-130.worker.ts
 * - ImportJobRolesWorker → available-tools/file-ingest-tools/file-ingest-worker/import-job-roles-129.worker.ts
 * - ImportSchemesWorker → available-tools/file-ingest-tools/file-ingest-worker/import-schemes-128.worker.ts
 */

@Module({
    imports: [WorkerQueueInfrastructureModule, FileIngestToolsModule],
    providers: [],
    exports: [FileIngestToolsModule],
})
export class GeneratedFileIngestBackgroundWorkersModule {}
