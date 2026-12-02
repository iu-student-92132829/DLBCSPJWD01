import { createMemo, onCleanup, Show, type Component } from 'solid-js';
import {
    handleFileChange,
    isBusy,
    jobId,
    jobStage,
    previewMode,
    setPreviewMode,
    setVideoDuration,
    videoFile,
} from '../state/jobState';
import ProcessingOverlay from './ProcessingOverlay';

/**
 * A previous of the video with information about the file.
 */
const VideoPreview: Component = () => {
    let fileInputRef: HTMLInputElement | undefined;

    // Make sure the previous URL revokes on clean up.
    const previewUrl = createMemo(() => {
        const file = videoFile();
        if (!file) return undefined;

        const url = URL.createObjectURL(file);
        onCleanup(() => URL.revokeObjectURL(url));

        return url;
    });

    // Check if there is a result.
    const hasResult = () => jobStage() === 'completed' && Boolean(jobId());

    const activeVideoSrc = () => {
        if (hasResult() && previewMode() === 'result') {
            return `/api/download/${jobId()}`;
        }
        return previewUrl();
    };

    return (
        <div class="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 lg:col-span-3">
            {/* Hidden file input. */}
            <input
                type="file"
                accept="video/*"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleFileChange}
            />

            <div class="flex flex-wrap items-center justify-between gap-3 text-sm">
                <Show when={videoFile()}>
                    {(file) => (
                        <div class="flex min-w-0 items-center gap-2">
                            <span class="truncate font-medium text-zinc-200">{file().name}</span>
                            <span class="shrink-0 text-zinc-400">
                                ({(file().size / (1024 * 1024)).toFixed(2)} MB)
                            </span>
                        </div>
                    )}
                </Show>

                {/* If there is a result show the preview. */}
                <Show when={hasResult()}>
                    <div class="flex rounded-lg border border-zinc-800 bg-zinc-900 p-0.5 text-xs">
                        <button
                            type="button"
                            onClick={() => setPreviewMode('original')}
                            class={`rounded-md px-2.5 py-1 font-medium cursor-pointer transition-colors ${previewMode() === 'original'
                                ? 'bg-zinc-700 text-white'
                                : 'text-zinc-400 hover:text-zinc-200'
                                }`}
                        >
                            Original
                        </button>

                        <button
                            type="button"
                            onClick={() => setPreviewMode('result')}
                            class={`rounded-md px-2.5 py-1 font-medium cursor-pointer transition-colors ${previewMode() === 'result'
                                ? 'bg-blue-600 text-white'
                                : 'text-zinc-400 hover:text-zinc-200'
                                }`}
                        >
                            Result
                        </button>
                    </div>
                </Show>
            </div>

            <div class="relative flex min-h-65 flex-1 items-center justify-center overflow-hidden rounded-lg bg-black">
                <Show when={activeVideoSrc()}>
                    {(src) => (
                        /* Make sure vertical videos don't move out of the page. */
                        <video
                            src={src()}
                            controls
                            onLoadedMetadata={(e) => {
                                if (previewMode() === 'original' && Number.isFinite(e.currentTarget.duration)) {
                                    /* Set the video duration. */
                                    setVideoDuration(e.currentTarget.duration);
                                }
                            }}
                            class="w-auto max-w-full max-h-[55vh] mx-auto block"
                        />
                    )}
                </Show>

                <Show when={isBusy()}>
                    <ProcessingOverlay />
                </Show>
            </div>

            <div class="flex justify-end">
                <button
                    type="button"
                    disabled={isBusy()}
                    onClick={() => fileInputRef?.click()}
                    class="text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Change video
                </button>
            </div>
        </div>
    );
};

export default VideoPreview;
