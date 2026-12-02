import { For, Show, type Component } from 'solid-js';
import {
    hardReset,
    isBusy,
    jobId,
    jobStage,
    MAX_SPEED,
    MIN_SPEED,
    muted,
    reverse,
    setMuted,
    setReverse,
    setSpeed,
    speed,
    submitJob,
    videoDuration,
} from '../state/jobState';
import ToggleSwitch from './ToggleSwitch';

const SPEED_PRESETS = [0.5, 1, 1.5, 2, 4];

// Format the duration using min:sec making sure it propperly displays times below 1 second.
const formatDuration = (seconds: number) => {
    if (seconds < 1) return `${seconds.toFixed(1)}s`;
    const total = Math.round(seconds);
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins}:${String(secs).padStart(2, '0')}`;
};

/**
 * The ccontrolls of the editor covering speed, mute, and reverse.
 * Controlls are disabled when processing.
 */
const EditorControls: Component = () => {
    return (
        /* Make the spacing consistent. */
        <div class="flex w-full flex-col justify-between gap-6 rounded-xl border border-zinc-800 bg-zinc-950/60 p-5 lg:col-span-2">
            {/* Video processing settings. */}

            <div class="flex flex-col gap-5">
                {/* Change the speed using a slider, direct editing, or presents. */}
                <div class="flex flex-col gap-3">
                    <div class="flex items-center justify-between gap-2">
                        <label for="speed" class="text-sm font-medium text-zinc-200">
                            Speed
                        </label>

                        <div class="flex items-center gap-1.5">
                            <input
                                id="speed"
                                type="number"
                                min={MIN_SPEED}
                                max={MAX_SPEED}
                                step="0.1"
                                disabled={isBusy()}
                                value={speed()}
                                class="w-20 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-right text-sm text-zinc-100 disabled:opacity-50"
                                onChange={(e) => {
                                    const parsed = e.currentTarget.valueAsNumber;
                                    const next = Number.isNaN(parsed) ? speed() : Math.min(MAX_SPEED, Math.max(MIN_SPEED, parsed));
                                    setSpeed(next);

                                    // Show the clamped value.
                                    e.currentTarget.value = String(next);
                                }}
                            />
                            <span class="text-sm text-zinc-400">×</span>
                        </div>
                    </div>

                    {/* A speed range slider input. */}
                    <input
                        type="range"
                        min={MIN_SPEED}
                        max={MAX_SPEED}
                        step="0.1"
                        disabled={isBusy()}
                        value={speed()}
                        onInput={(e) => setSpeed(e.currentTarget.valueAsNumber)}
                        class="w-full accent-blue-500 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    />

                    {/* Speed presets generated using a 'For' component. */}
                    <div class="grid grid-cols-5 gap-1.5">
                        <For each={SPEED_PRESETS}>
                            {(preset) => (
                                <button
                                    type="button"
                                    disabled={isBusy()}
                                    onClick={() => setSpeed(preset)}
                                    class={`rounded-md py-1 text-xs font-medium cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${speed() === preset
                                        ? 'bg-blue-600 text-white'
                                        : 'border border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                                        }`}
                                >
                                    {preset}×
                                </button>
                            )}
                        </For>
                    </div>
                </div>

                <div class="flex flex-col gap-2.5">
                    {/* Reverse. */}
                    <ToggleSwitch
                        label="Reverse"
                        description="Play video and audio backwards"
                        checked={reverse()}
                        disabled={isBusy()}
                        onChange={setReverse}
                    />

                    {/* Mute. */}
                    <ToggleSwitch
                        label="Mute"
                        description="Remove the audio track"
                        checked={muted()}
                        disabled={isBusy()}
                        onChange={setMuted}
                    />
                </div>

                {/* Predict the video duration after the changes. I'm using a '→' symbol here because '->' bugged out my editor for some reason. */}
                <Show when={videoDuration()}>
                    {(duration) => (
                        <div class="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/40 px-3.5 py-2.5 text-xs">
                            <span class="text-zinc-400">Estimated duration</span>
                            <span class="font-medium text-zinc-200">
                                {formatDuration(duration())} → {formatDuration(duration() / speed())}
                            </span>
                        </div>
                    )}
                </Show>
            </div>

            {/* Block the buttons if processing. */}
            <div class="flex flex-col gap-2">
                <Show
                    when={jobStage() === 'completed' ? jobId() : undefined}
                    fallback={
                        <button
                            onClick={() => submitJob()}
                            disabled={isBusy()}
                            class="btn-primary w-full"
                        >
                            {isBusy() ? 'Processing...' : 'Process'}
                        </button>
                    }
                >
                    {(id) => (
                        <>
                            <a href={`/api/download/${id()}`} download="" class="btn-primary w-full text-center">
                                Download
                            </a>
                            <button
                                onClick={() => submitJob()}
                                disabled={isBusy()}
                                class="btn-secondary w-full"
                            >
                                Re-process
                            </button>
                        </>
                    )}
                </Show>

                <button
                    onClick={hardReset}
                    disabled={isBusy()}
                    class="btn-secondary w-full"
                >
                    Restart
                </button>
            </div>
        </div>
    );
};

export default EditorControls;
