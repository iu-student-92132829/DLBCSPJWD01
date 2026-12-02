import { type Component } from 'solid-js';
import { errorMessage, variableReset } from '../state/jobState';

/**
 * Shown an error with a way to return.
 */
const ErrorStage: Component = () => {
    return (
        <div class="flex w-full max-w-md flex-col items-center gap-4 rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center">
            {/* COMMENT HERE */}
            <div class="flex h-12 w-12 items-center justify-center rounded-full bg-red-500/20 text-red-400">
                <svg
                    class="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="1.75"
                >
                    <path
                        /* Source: https://www.svgrepo.com/svg/379925/alert-error
                           COLLECTION: Basicons Interface Line Icons
                           LICENSE: MIT License
                           AUTHOR: basicons
                        */
                        d={"M2.20164 18.4695L10.1643 4.00506C10.9021 2.66498 13.0979 2.66498 13.8357 4.00506L21.7984 18.4695C22.4443 19.6428 21.4598 21 19.9627 21H4.0373C2.54022 21 1.55571 19.6428 2.20164 18.4695Z"} stroke={"#000000"} stroke-width={"2"} stroke-linecap={"round"} stroke-linejoin={"round"} /><path d={"M12 9V13"} stroke={"#000000"} stroke-width={"2"} stroke-linecap={"round"} stroke-linejoin={"round"} /><path d={"M12 17.0195V17"} stroke={"#000000"} stroke-width={"2"} stroke-linecap={"round"} stroke-linejoin={"round"}
                    />
                </svg>
            </div>

            <div>
                <h2 class="text-base font-semibold text-zinc-100">Something went wrong</h2>
                <p class="mt-1 text-sm text-red-300">{errorMessage()}</p>
            </div>

            <button onClick={variableReset} class="btn-primary mt-1">
                Return
            </button>
        </div>
    );
};

export default ErrorStage;
