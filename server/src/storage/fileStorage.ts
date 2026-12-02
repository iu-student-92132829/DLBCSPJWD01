import fs from 'node:fs';
import { OUTPUT_DIR, UPLOAD_DIR } from '../setup.js';
import path from 'node:path';
import { UUID } from '../models/job.js';

// Get the paths of files in the upload/output directories.

/**
 * Get the upload path making sure the file exists.
 */
export function getUploadPath(id: UUID, ext: string): string | undefined {
    const cleanExt = ext.startsWith('.') ? ext.slice(1) : ext;
    const filePath = path.join(UPLOAD_DIR, `${id}.${cleanExt}`);
    return fs.existsSync(filePath) ? filePath : undefined;
}

/**
 * Get the destined output path.
 */
export function getOutputTargetPath(id: UUID, ext: string): string {
    const cleanExt = ext.startsWith('.') ? ext.slice(1) : ext;
    const filePath = path.join(OUTPUT_DIR, `${id}.${cleanExt}`);
    return filePath;
}

/**
 * Get the output path making sure the file exists.
 */
export function getOutputPath(id: UUID, ext: string): string | undefined {
    const filePath = getOutputTargetPath(id, ext);
    return fs.existsSync(filePath) ? filePath : undefined;
}
