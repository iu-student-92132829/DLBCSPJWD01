export type UUID = string;

export enum JobStage {
    Enqueued = 'enqueued',
    Processing = 'processing',
    Completed = 'completed',
    Failed = 'failed',
}

export interface JobData {
    ext: string;
    speed: number; // 1 = no speed change.
    reverse: boolean; // false = no reverse.
    mute: boolean; // false = no mute.
    stage: JobStage;
    processingProgress: number;
    queuePosition: number | undefined; // 0 = the current processing job.
    error: string | undefined;
}
