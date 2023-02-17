import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgBomUpper extends StgMasterBase {
    bomUpperId?: number;
    ulPartNumber?: string;
    ulPartRev?: string;
    businessUnit?: string;
    workOrder?: string;
    ulBomMtsn?: number;
    attachmentGrp?: number;
    alternate?: string;
    bomConfigId?: string;
}