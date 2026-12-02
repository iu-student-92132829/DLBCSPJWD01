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
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            { /* Upload icon svg. */}
                            {/* Source: https://github.com/cjpatoilo/linearicons/blob/main/dist/svg/upload.svg
                                COLLECTION: Linearicons
                                LICENSE: MIT License
                                AUTHOR: cjpatoilo
                            */}
                            <path d="M17.5 19h-16c-0.827 0-1.5-0.673-1.5-1.5v-2c0-0.276 0.224-0.5 0.5-0.5s0.5 0.224 0.5 0.5v2c0 0.276 0.224 0.5 0.5 0.5h16c0.276 0 0.5-0.224 0.5-0.5v-2c0-0.276 0.224-0.5 0.5-0.5s0.5 0.224 0.5 0.5v2c0 0.827-0.673 1.5-1.5 1.5z" />
                            <path d="M14.854 8.646l-5-5c-0.195-0.195-0.512-0.195-0.707 0l-5 5c-0.195 0.195-0.195 0.512 0 0.707s0.512 0.195 0.707 0l4.146-4.146v10.293c0 0.276 0.224 0.5 0.5 0.5s0.5-0.224 0.5-0.5v-10.293l4.146 4.146c0.098 0.098 0.226 0.146 0.354 0.146s0.256-0.049 0.354-0.146c0.195-0.195 0.195-0.512 0-0.707z" />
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
