import EventEmitter from 'node:events';
import { JobData, UUID } from '../models/job.js';

export const jobs = new Map<UUID, JobData>();
const jobEvents = new EventEmitter();

/**
 * Emit a job to the job event listeners.
 */
export function emitJob(id: UUID) {
    const job = jobs.get(id);
    if (job) jobEvents.emit(id, { ...job });
}

/**
 * Register a job event listeners.
 */
export function onJobEvent(id: UUID, listener: (jobData: JobData) => void) {
    jobEvents.on(id, listener);
}

/**
 * Unregister a job event listeners.
 */
export function offJobEvent(id: UUID, listener: (jobData: JobData) => void) {
    jobEvents.off(id, listener);
}
