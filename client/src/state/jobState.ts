import { createSignal, JSX } from 'solid-js';

export enum Stage {
    Upload = 'upload',
    Editor = 'editor',
    Error = 'error',
}

export enum ResetType {
    None = 'none',
    Soft = 'soft',
    Hard = 'hard',
}

export const MIN_SPEED = 0.1;
export const MAX_SPEED = 16;
export const MAX_UPLOAD_MB = 32;

export const [stage, setStage] = createSignal<Stage>(Stage.Upload);
export const [videoFile, setVideoFile] = createSignal<File | undefined>(undefined);
export const [videoDuration, setVideoDuration] = createSignal<number | undefined>(undefined);
export const [jobId, setJobId] = createSignal<string | undefined>(undefined);
export const [jobStage, setJobStage] = createSignal<'enqueued' | 'processing' | 'completed' | 'failed' | undefined>(undefined);
export const [jobQueuePosition, setJobQueuePosition] = createSignal<number | undefined>(undefined);
export const [jobProgress, setJobProgress] = createSignal<number | undefined>(undefined);
export const [speed, setSpeed] = createSignal(1);
export const [reverse, setReverse] = createSignal(false);
export const [muted, setMuted] = createSignal(false);
export const [errorMessage, setErrorMessage] = createSignal<string | undefined>();
export const [errorResetType, setErrorResetType] = createSignal<ResetType>(ResetType.None);
export const [toast, setToast] = createSignal<string | undefined>();
export const [isSubmitting, setIsSubmitting] = createSignal(false);
export const [previewMode, setPreviewMode] = createSignal<'original' | 'result'>('original');
export const isBusy = () => isSubmitting() || jobStage() === 'enqueued' || jobStage() === 'processing';

export let toastTimer: number | undefined;
let eventSource: EventSource | undefined;

/**
 * Show a minor error to the user via a toast pop up.
 */
const showToast = (message: string) => {
    clearTimeout(toastTimer);
    setToast(message);
    toastTimer = setTimeout(() => setToast(undefined), 4000);
};

/**
 * Show a major error to the user by going to
 */
const showError = (message: string, resetType: ResetType) => {
    eventSource?.close();
    eventSource = undefined;
    setIsSubmitting(false);
    setErrorMessage(message);
    setErrorResetType(resetType);
    setStage(Stage.Error);
};

/**
 * Helper to select a video file.
 */
export const selectVideoFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith("video/")) {
        showToast("Please select a valid video file.");
        return;
    }

    if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
        showToast(`File is too large. Maximum size is ${MAX_UPLOAD_MB} MB.`);
        return;
    }

    // Move to the editor if a valid video is selected.
    softReset(Stage.Editor);
    setVideoDuration(undefined);
    setVideoFile(file);
};

/**
 * Sets the video file if it is an actual file.
 */
export const handleFileChange: JSX.EventHandler<HTMLInputElement, Event> = (e) => {
    selectVideoFile(e.currentTarget.files?.[0]);
    e.currentTarget.value = "";
};

/**
 * Submits a job to the server based on the current settings.
 * The stage will automatically be set to 'processing' if it is successful.
 * An event source is registered that will automatically set the stage to 'result' if the job finishes.
 */
export const submitJob = async () => {
    const file = videoFile();
    if (!file || isBusy()) return;

    const form = new FormData();

    form.append("task", JSON.stringify({
        speed: speed(),
        reverse: reverse(),
        mute: muted(),
    }));

    form.append("video", file);

    // Reset everything to get ready for the video to process.
    eventSource?.close();
    eventSource = undefined;
    setJobId(undefined);
    setJobStage(undefined);
    setJobQueuePosition(undefined);
    setJobProgress(undefined);
    setPreviewMode('original');
    setIsSubmitting(true);

    try {
        const result = await fetch("/api/upload", {
            method: "POST",
            body: form,
        });

        const data = await result.json();

        if (!result.ok) {
            throw new Error(data.error ?? `Upload failed (${result.status})`);
        }

        setJobId(data.id);
        setIsSubmitting(false);
        setJobStage('enqueued');

        // Register an event source that listens to queue/progress data and stage changes.
        eventSource = new EventSource(`/api/events/${data.id}`);

        eventSource.onmessage = (event) => {
            const jobData = JSON.parse(event.data);

            setJobStage(jobData.stage);
            setJobQueuePosition(jobData.queuePosition);
            setJobProgress(jobData.processingProgress);

            if (jobData.stage === "failed") {
                showError(jobData.error ?? "Video processing failed.", ResetType.Soft);
            } else if (jobData.stage === "completed") {
                eventSource?.close();
                eventSource = undefined;
                setPreviewMode('result');
            }
        };

        eventSource.onerror = () => {
            eventSource?.close();
            eventSource = undefined;
            showError("Lost connection to the server.", ResetType.Soft);
        };
    } catch (err) {
        showError(err instanceof Error ? err.message : "Upload failed.", ResetType.Soft);
    }
};

/**
 * Resets only variables related to the submitted job.
 */
export const softReset = (stage: Stage = Stage.Editor) => {
    // Stop listening to the old job.
    eventSource?.close();
    eventSource = undefined;

    // Clear the upload and job state.
    setIsSubmitting(false);
    setPreviewMode('original');
    setJobId(undefined);
    setJobStage(undefined);
    setJobQueuePosition(undefined);
    setJobProgress(undefined);

    setStage(stage);
};

/**
 * Resets variables related to a submitted job.
 * Additionally resets all user inputs.
 */
export const hardReset = () => {
    // Reset the upload.
    setVideoFile(undefined);
    setVideoDuration(undefined);

    // Reset settings back to their default values.
    setSpeed(1);
    setReverse(false);
    setMuted(false);

    softReset(Stage.Upload);
};

/**
 * Either doesn't reset, does a soft reset, or a hard reset depending on the error reset type variable.
 */
export const variableReset = () => {
    switch (errorResetType()) {
        case ResetType.None:
            break;
        case ResetType.Soft:
            softReset();
            break;
        case ResetType.Hard:
            hardReset();
            break;
    }
};
