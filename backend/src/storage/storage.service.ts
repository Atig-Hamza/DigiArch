
import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class StorageService {
    private readonly baseDir = path.resolve('archive_storage');

    constructor() {
        if (!fs.existsSync(this.baseDir)) {
            fs.mkdirSync(this.baseDir, { recursive: true });
        }
    }

    ensureDirectory(dirPath: string) {
        const fullPath = path.join(this.baseDir, dirPath);
        if (!fs.existsSync(fullPath)) {
            fs.mkdirSync(fullPath, { recursive: true });
        }
        return fullPath;
    }

    saveFile(fileBuffer: Buffer, originalName: string, relativeDir: string): string {
        const dir = this.ensureDirectory(relativeDir);
        let fileName = originalName;
        let fullPath = path.join(dir, fileName);

        let counter = 1;
        const ext = path.extname(originalName);
        const name = path.basename(originalName, ext);

        while (fs.existsSync(fullPath)) {
            fileName = `${name}${counter}${ext}`;
            fullPath = path.join(dir, fileName);
            counter++;
        }

        fs.writeFileSync(fullPath, fileBuffer);
        return fileName;
    }

    saveMetadata(metadata: any, relativeDir: string, fileName: string) {
        const dir = this.ensureDirectory(relativeDir);
        const jsonName = fileName.replace(/\.pdf$/i, '') + '.json';
        fs.writeFileSync(path.join(dir, jsonName), JSON.stringify(metadata, null, 2));
    }

    getAbsolutePath(relativePath: string): string {
        return path.join(this.baseDir, relativePath);
    }
}
