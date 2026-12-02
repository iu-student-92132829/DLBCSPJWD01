import { createSignal, type Component } from 'solid-js';
import { handleFileChange, MAX_UPLOAD_MB, selectVideoFile } from '../state/jobState';

/**
 * Drag and drop upload area with optional browsing support.
 */
const UploadStage: Component = () => {
    let fileInputRef: HTMLInputElement | undefined;
    const [isDragging, setIsDragging] = createSignal(false);

    return (
        <>
            {/* Hidden file input. */}
            <input
                type="file"
                accept="video/*"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleFileChange}
            />

            {/* Show a file drag and drop area if the video isn't uplaoded. */}
            <button
                type="button"
                onClick={() => fileInputRef?.click()}
                onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    selectVideoFile(e.dataTransfer?.files?.[0]);
                }}

                /* Adjust the appearance based on if the user is dragging. */
                class={`w-full min-h-[45vh] rounded-xl border-2 border-dashed p-8 flex flex-col items-center justify-center cursor-pointer transition-colors ${isDragging()
                    ? 'border-blue-500 bg-blue-500/10'
                    : 'border-zinc-700 bg-zinc-950/40 hover:border-zinc-500 hover:bg-zinc-800/40'
                    }`}
            >
                <div class="pointer-events-none flex flex-col items-center gap-3 text-center">
                    <div class="rounded-full bg-zinc-800 p-4 text-zinc-300">
                        <svg
                            class="h-8 w-8"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            stroke-width="1.5"
                        >
                            { /* Upload icon svg. */}
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"
                            />
                        </svg>
                    </div>

                    <div>
                        {/* Adjust the text based on if the user is draging. */}
                        <p class="text-lg font-medium text-zinc-100">
                            {isDragging() ? 'Drop video to upload' : 'Drag & drop a video here'}
                        </p>
                        <p class="mt-1 text-sm text-zinc-400">
                            or click to browse your files
                        </p>
                    </div>

                    <p class="mt-2 rounded-full bg-zinc-800/80 px-3 py-1 text-xs text-zinc-400">
                        MP4, WebM, MOV : Max {MAX_UPLOAD_MB} MB
                    </p>
                </div>
            </button>
        </>
    );
};

export default UploadStage;
