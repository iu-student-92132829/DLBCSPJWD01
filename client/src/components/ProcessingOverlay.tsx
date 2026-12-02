import { Match, Switch, type Component } from 'solid-js';
import { isSubmitting, jobProgress, jobQueuePosition, jobStage } from '../state/jobState';

/**
 * The processing overlay which covers the video when any form of processing happens.
 */
const ProcessingOverlay: Component = () => {
    return (
        /* Overlay on the video that changes state based on the processing stage. */
        <div class="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-zinc-950/85 p-6 backdrop-blur-sm">
            {/* Spinner always visible. */}
            <div class="h-10 w-10 animate-spin rounded-full border-4 border-zinc-700 border-t-blue-500" />

            <Switch>
                <Match when={isSubmitting()}>
                    <p class="text-sm font-medium text-zinc-200">Uploading video...</p>
                </Match>

                <Match when={jobStage() === 'enqueued'}>
                    <p class="text-sm font-medium text-zinc-200">
                        {jobQueuePosition() !== undefined
                            ? `Queue position: ${jobQueuePosition()}`
                            : 'Waiting in queue...'}
                    </p>
                </Match>

                <Match when={jobStage() === 'processing'}>
                    <div class="w-full max-w-md px-6 flex flex-col gap-2">
                        <div class="flex justify-between text-sm">
                            <span>Processing...</span>
                            <span>{Math.round((jobProgress() ?? 0) * 100)}%</span>
                        </div>

                        {/* Processing track. */}
                        <div
                            class="h-3 w-full overflow-hidden rounded-full bg-zinc-800"
                            role="progressbar"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={Math.round((jobProgress() ?? 0) * 100)}
                        >
                            {/* Fill it based on the progress. */}
                            <div
                                class="h-full rounded-full bg-blue-500 transition-[width] duration-300 ease-out"
                                style={{ width: `${Math.min(1, Math.max(0, jobProgress() ?? 0)) * 100}%` }}
                            />
                        </div>
                    </div>
                </Match>
            </Switch>
        </div>
    );
};

export default ProcessingOverlay;
