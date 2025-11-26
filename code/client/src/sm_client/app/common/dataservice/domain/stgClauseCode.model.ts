import { StgMasterBase } from '../domain/StgMasterBase.model';
import { Buffer } from 'exceljs';
export interface StgClauseCode extends StgMasterBase {
    clauseCodeId?: number;
    clauseCode?: string;
    clauseDesc?: string;
    attachmentFileName?: string;
    fileAttachment?: Buffer[];
    clauseText?: string;
}