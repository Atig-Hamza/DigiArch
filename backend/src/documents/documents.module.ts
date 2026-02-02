
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DocumentsController } from './documents.controller';
import { DocumentsService } from './documents.service';
import { Doc, DocSchema } from './schemas/document.schema';
import { StorageModule } from '../storage/storage.module';
import { AnalysisModule } from '../analysis/analysis.module';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: Doc.name, schema: DocSchema }]),
        StorageModule,
        AnalysisModule,
    ],
    controllers: [DocumentsController],
    providers: [DocumentsService],
})
export class DocumentsModule { }
