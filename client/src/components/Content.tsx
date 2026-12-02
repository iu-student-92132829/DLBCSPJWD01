import { Match, onCleanup, Show, Switch, type Component } from 'solid-js';
import Toast from './Toast';
import { Stage, stage, toast, toastTimer } from '../state/jobState';
import UploadStage from './UploadStage';
import EditorStage from './EditorStage';
import ErrorStage from './ErrorStage';

/**
 * The content being shown on the webpage, it is either the upload, editor, or an error with the toasts being shown here too.
 */
const Content: Component = () => {
    onCleanup(() => clearTimeout(toastTimer));

    return (
        <div id="content" class="flex flex-1 flex-col justify-center items-center gap-4 w-full p-4 sm:p-6">
            <Show when={toast()}>
                {(message) => (
                    <Toast message={message()} />
                )}
            </Show>

            <main class={`w-full min-h-[40vh] rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl sm:p-8 flex flex-col items-center justify-center ${stage() === Stage.Editor ? 'max-w-5xl' : 'max-w-2xl'
                }`}>
                <Switch>
                    <Match when={stage() === Stage.Upload}>
                        <UploadStage />
                    </Match>
                    <Match when={stage() === Stage.Editor}>
                        <EditorStage />
                    </Match>
                    <Match when={stage() === Stage.Error}>
                        <ErrorStage />
                    </Match>
                </Switch>
            </main>
        </div>
    );
};

export default Content;
