
import { Injectable } from '@nestjs/common';

export interface ExtractedData {
    first_name: string;
    last_name: string;
    cin: string | null;
    department: string;
    document_type: string;
    signature_detected: boolean;
}

@Injectable()
export class AnalysisService {
    async analyzeDocument(buffer: Buffer, filename: string): Promise<ExtractedData> {
        // Matches: LastName_FirstName_CIN.pdf (supports hyphens, spaces, alphanumeric)
        const namePattern = /^([\w\-\s]+)_([\w\-\s]+)_([\w\-\s]+)\.pdf$/i;
        const match = filename.match(namePattern);

        if (match) {
            return {
                last_name: match[1],
                first_name: match[2],
                cin: match[3],
                department: 'HR',
                document_type: 'Contract',
                signature_detected: true,
            };
        }

        return {
            first_name: 'Unknown',
            last_name: 'Unknown',
            cin: null,
            department: 'Unsorted',
            document_type: 'Scan',
            signature_detected: false,
        };
    }
}
