import { type Component } from 'solid-js';
import VideoPreview from './VideoPreview';
import EditorControls from './EditorControls';

// Full video editor with in place processing.
const EditorStage: Component = () => {
    return (
        <div class="grid w-full grid-cols-1 gap-6 lg:grid-cols-5">
            <VideoPreview />
            <EditorControls />
        </div>
    );
};

export default EditorStage;
