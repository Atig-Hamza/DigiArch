import { Controller, Get, Post, Param, UseInterceptors, UploadedFile, UseGuards, Request, Query, Res } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { DocumentsService } from './documents.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { Response } from 'express';

@Controller('documents')
@UseGuards(JwtAuthGuard)
export class DocumentsController {
    constructor(private documentsService: DocumentsService) { }

    @Post('upload')
    @UseInterceptors(FileInterceptor('file'))
    async uploadFile(@UploadedFile() file: Express.Multer.File, @Request() req: any) {
        return this.documentsService.uploadDocument(file, req.user.username);
    }

    @Get()
    async findAll(@Query() query: any) {
        return this.documentsService.findAll(query);
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.documentsService.findOne(id);
    }

    @Get(':id/file')
    async getFile(@Param('id') id: string, @Res() res: Response) {
        const doc = await this.documentsService.findOne(id);
        if (!doc) return res.status(404).send('Not Found');
        const filePath = this.documentsService.getFilePath(doc);
        return res.sendFile(filePath);
    }
}
