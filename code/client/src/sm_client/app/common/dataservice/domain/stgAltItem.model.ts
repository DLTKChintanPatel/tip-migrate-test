import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgAltItem extends StgMasterBase {
    stgAltItemId?: number;
    partNumber?: string;
    altPartSeqNo?: number;
    preferredPart?: string;
    supplier?: string;
    supplierPartNumber?: string;
    supplierPartRev?: string;
    manufacturer?: string;
    mfgPartNumber?: string;
    mfgPartRev?: string;
}