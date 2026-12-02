import ffmpeg from '@modernized/fluent-ffmpeg';
import { JobData, UUID } from '../models/job.js';
import { getUploadPath } from '../storage/fileStorage.js';

/**
 * Gets the duration of an uploaded file using ffprobe.
 * Returns undefined if the upload path doesn't exist OR the duration is not a valid number.
 * This process happens asynchronously.
 */
export async function getUploadDuration(id: UUID, ext: string): Promise<number | undefined> {
    const uploadPath = getUploadPath(id, ext);
    if (uploadPath === undefined) return undefined;

    return new Promise((resolve, _) => {
        ffmpeg.ffprobe(uploadPath, (err, data) => {
            if (err) return resolve(undefined); // No progress reporting.

            const duration = data.format.duration;

            if (typeof duration === 'number' && Number.isFinite(duration) && duration > 0) {
                resolve(duration);
            } else {
                resolve(undefined);
            }
        });
    });
}

// Build ffmpeg filters.

/**
 * Handles speeds below 0.5 by chaining multiple 'atempo' parameters.
 */
function handleAtempo(speed: number): string {
    // Work outside of the box.
    if (speed >= 0.5 && speed <= 100.0) {
        return `atempo=${speed}`;
    }

    // Chain atempo filters as ffmpeg does not allow values below '0.5'.

    let remaining = speed;
    const factors: string[] = [];

    while (remaining < 0.5) {
        factors.push('0.5');
        remaining /= 0.5;
    }

    if (remaining !== 1.0) {
        factors.push(remaining.toFixed(4));
    }

    return factors.map(f => `atempo=${f}`).join(',');
}

/**
 * Builds the ffmpeg filters.
 * 'mute' removes the entire audio stream to optimize file size.
 */
export function getFFmpegFilters(job: JobData): string[] {
    const videoFilters: string[] = [];
    const audioFilters: string[] = [];

    // Handle reversing.
    if (job.reverse) {
        videoFilters.push('reverse');
        audioFilters.push('areverse');
    }

    // Handle changing the speed.
    if (job.speed !== 1) {
        videoFilters.push(`setpts=${1 / job.speed}*PTS`);
        audioFilters.push(handleAtempo(job.speed));
    }

    // Handle arguments
    const args: string[] = [];

    // Audio filters
    if (job.mute) {
        // Remove the audio stream.
        args.push('-an');
    } else {
        if (audioFilters.length > 0) {
            args.push('-af', audioFilters.join(','));
        }
    }

    // Video filters
    if (videoFilters.length > 0) {
        args.push('-vf', videoFilters.join(','));
    }

    return args;
}
