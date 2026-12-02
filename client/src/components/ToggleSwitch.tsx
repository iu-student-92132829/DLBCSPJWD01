import { type Component } from 'solid-js';

interface ToggleSwitchProps {
    label: string;
    description: string;
    checked: boolean;
    disabled?: boolean;
    onChange: (checked: boolean) => void;
}

/**
 * Toggles between two states.
 */
const ToggleSwitch: Component<ToggleSwitchProps> = (props) => {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={props.checked}
            disabled={props.disabled}
            onClick={() => props.onChange(!props.checked)}
            class="flex w-full items-center justify-between gap-4 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3.5 py-3 text-left cursor-pointer transition-colors hover:border-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
            <div>
                <p class="text-sm font-medium text-zinc-100">{props.label}</p>
                <p class="text-xs text-zinc-400">{props.description}</p>
            </div>

            {/* Uses flex to vertically center the thumb. The thumb slides via transform. */}
            <span
                class={`inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${props.checked ? 'bg-blue-600' : 'bg-zinc-700'
                    }`}
            >
                <span
                    class={`h-4 w-4 rounded-full bg-white transition-transform ${props.checked ? 'translate-x-6' : 'translate-x-1'
                        }`}
                />
            </span>
        </button>
    );
};

export default ToggleSwitch;
