import type { Component } from 'solid-js';

/**
 * Header of the page which is repsnive based on mobile or computer layours.
 */
const Header: Component = () => {
    return (
        <header id="header" class="w-full border-b border-zinc-800 bg-zinc-900/80 text-zinc-100 backdrop-blur">
            {/* Center on small screens, on the left on larger screens. */}
            <div class="mx-auto flex max-w-6xl items-center justify-center gap-3 px-4 py-3 md:justify-start md:px-6 md:py-4">

                {/* An icon that looks like a video's play button. */}
                <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400 ring-1 ring-blue-500/30">
                    <svg
                        class="h-5 w-5"
                        fill="none" // Keep only outline.
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        stroke-width="1.75"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            /* Source: https://www.svgrepo.com/svg/347873/triangle-right
                               COLLECTION: Octicons Interface Icons
                               LICENSE: MIT License
                               AUTHOR: Primer */
                            d="M15.146 12.354l-5.792 5.792a.5.5 0 01-.854-.353V6.207a.5.5 0 01.854-.353l5.792 5.792a.5.5 0 010 .708z"
                        />
                    </svg>
                </div>

                { /* Bottom text to make the header look mnore filled up. */}
                <div class="text-center md:text-left">
                    <h1 class="text-lg font-bold leading-tight sm:text-xl">
                        Video speed & reversal tool
                    </h1>
                    <p class="hidden text-xs text-zinc-400 sm:block">
                        Adjust playback speed, reverse, or mute videos
                    </p>
                </div>
            </div>
        </header>
    );
};

export default Header;
