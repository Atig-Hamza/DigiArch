
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Doc, DocDocument } from './schemas/document.schema';
import { StorageService } from '../storage/storage.service';
import { AnalysisService } from '../analysis/analysis.service';
import * as path from 'path';

@Injectable()
export class DocumentsService {
    constructor(
        @InjectModel(Doc.name) private docModel: Model<DocDocument>,
        private storageService: StorageService,
        private analysisService: AnalysisService,
    ) { }

    async uploadDocument(file: Express.Multer.File, uploader: string) {
        const analysis = await this.analysisService.analyzeDocument(file.buffer, file.originalname);

        // Construct Path
        let relativePath = '';
        if (analysis.cin) {
            relativePath = path.join(
                `${analysis.last_name}_${analysis.first_name}_${analysis.cin}`,
                analysis.department,
                analysis.document_type
            );
        } else {
            // Fallback logic
            const folderName = `${analysis.document_type}_${analysis.last_name}_${analysis.first_name}`;
            relativePath = path.join(analysis.department, folderName);
        }

        // Save File
        const savedFileName = this.storageService.saveFile(file.buffer, file.originalname, relativePath);

        // Create Full Metadata
        const fullMetadata = {
            department_description: "",
            document_description: "",
            document_status: "valid",
            human_verification_required: false,
            scan_date: new Date().toISOString(),
            archiving_manager: uploader,
            ...analysis, // Spread analysis last to ensure extracted fields take precedence if any overlap
        };

        // Save Metadata to Disk
        this.storageService.saveMetadata(fullMetadata, relativePath, savedFileName);

        // Save to DB
        const newDoc = new this.docModel({
            filename: savedFileName,
            originalName: file.originalname,
            path: path.join(relativePath, savedFileName),
            metadata: fullMetadata, // Store consistent metadata
            uploader,
        });
        return newDoc.save();
    }

    async findAll(query: any) {
        const filter: any = {};
        if (query.search) {
            filter.$or = [
                { 'metadata.first_name': new RegExp(query.search, 'i') },
                { 'metadata.last_name': new RegExp(query.search, 'i') },
                { 'metadata.cin': new RegExp(query.search, 'i') },
                { 'metadata.department': new RegExp(query.search, 'i') },
                { 'metadata.document_type': new RegExp(query.search, 'i') },
            ];
        }
        return this.docModel.find(filter).sort({ createdAt: -1 }).exec();
    }

    async findOne(id: string) {
        return this.docModel.findById(id).exec();
    }

    getFilePath(doc: DocDocument): string {
        return this.storageService.getAbsolutePath(doc.path);
    }
}
