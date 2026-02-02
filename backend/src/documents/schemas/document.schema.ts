
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type DocDocument = Doc & Document;

@Schema({ timestamps: true })
export class Doc {
    @Prop({ required: true })
    filename: string;

    @Prop({ required: true })
    originalName: string;

    @Prop({ required: true })
    path: string;

    @Prop({ type: Object })
    metadata: any;

    @Prop()
    uploader: string;
}

export const DocSchema = SchemaFactory.createForClass(Doc);
